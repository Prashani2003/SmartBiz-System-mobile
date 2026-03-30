import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import API from "../services/api";
import { useNavigation } from "@react-navigation/native";

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Orders</Text>

        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => navigation.navigate("CreateOrder")}
        >
          <Text style={styles.createText}>CREATE</Text>
        </TouchableOpacity>
      </View>

      {/* TABLE */}
      <View style={styles.table}>

        {/* TABLE HEADER */}
        <View style={styles.rowHeader}>
          <Text style={styles.headerCell}>ID</Text>
          <Text style={styles.headerCell}>Customer</Text>
          <Text style={styles.headerCell}>Total</Text>
          <Text style={styles.headerCell}>Date</Text>
          <Text style={styles.headerCell}>Actions</Text>
        </View>

        {/* NO DATA */}
        {orders.length === 0 && (
          <Text style={styles.noData}>No orders found</Text>
        )}

        {/* ROWS */}
        {orders.map((order) => (
          <View key={order.id} style={styles.row}>
            <Text style={styles.cell}>{order.id}</Text>
            <Text style={styles.cell}>{order.customer_name}</Text>
            <Text style={styles.cell}>Rs. {order.total}</Text>
            <Text style={styles.cell}>{order.date}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.viewBtn}
                onPress={() =>
                  navigation.navigate("OrderDetails", { id: order.id })
                }
              >
                <Text style={styles.btnText}>VIEW</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.invoiceBtn}
                onPress={() =>
                  navigation.navigate("Invoice", { id: order.id })
                }
              >
                <Text style={styles.btnText}>INV</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 10,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  createBtn: {
    backgroundColor: "#3b82f6",
    padding: 8,
    borderRadius: 6,
  },

  createText: {
    color: "#fff",
    fontWeight: "bold",
  },

  table: {
    backgroundColor: "#1e293b",
    borderRadius: 10,
    padding: 10,
  },

  rowHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
    paddingBottom: 5,
    marginBottom: 5,
  },

  headerCell: {
    flex: 1,
    color: "#94a3b8",
    fontWeight: "bold",
    fontSize: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
    paddingVertical: 8,
  },

  cell: {
    flex: 1,
    color: "#e2e8f0",
    fontSize: 12,
  },

  actions: {
    flexDirection: "row",
    flex: 1,
  },

  viewBtn: {
    backgroundColor: "#3b82f6",
    padding: 5,
    borderRadius: 5,
    marginRight: 5,
  },

  invoiceBtn: {
    backgroundColor: "#22c55e",
    padding: 5,
    borderRadius: 5,
  },

  btnText: {
    color: "#fff",
    fontSize: 10,
  },

  noData: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 10,
  },
});