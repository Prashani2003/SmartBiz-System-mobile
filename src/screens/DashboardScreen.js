import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import axios from "axios";

export default function DashboardScreen({ navigation }) {

  const [data, setData] = useState({
    total_products: 0,
    total_orders: 0,
    total_revenue: 0,
    low_stock: 0,
  });

  const [sales, setSales] = useState([]);
  const [recent, setRecent] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  const BASE_URL = "http://192.168.1.11:5000/api"; // ⚠️ change if needed

  useEffect(() => {

    // 🔹 Dashboard summary
    axios.get(`${BASE_URL}/dashboard`)
      .then(res => setData(res.data))
      .catch(err => console.log(err));

    // 🔹 Sales data (same logic as web)
    axios.get(`${BASE_URL}/dashboard/sales`)
      .then(res => {

        const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

        const formatted = days.map(day => {
          const found = res.data.find(item =>
            new Date(item.date).toLocaleDateString("en-US",{ weekday:"short"}) === day
          );

          return {
            day,
            sales: found ? found.total : 0
          };
        });

        setSales(formatted);

      })
      .catch(err => console.log(err));

    // 🔹 Recent sales
    axios.get(`${BASE_URL}/dashboard/recent-sales`)
      .then(res => setRecent(res.data))
      .catch(err => console.log(err));

    // 🔹 Top products
    axios.get(`${BASE_URL}/dashboard/top-products`)
      .then(res => setTopProducts(res.data))
      .catch(err => console.log(err));

  }, []);

  return (
    <ScrollView style={styles.container}>

      {/* Drawer button */}
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Text style={{ color: "#60a5fa", marginBottom: 10 }}>☰ Menu</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Dashboard</Text>
      <Text style={styles.sub}>Overview of your business</Text>

      {/* ===== CARDS ===== */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={{ color: "#4ade80" }}>Revenue</Text>
          <Text style={styles.value}>Rs. {data.total_revenue}</Text>
        </View>

        <View style={styles.card}>
          <Text style={{ color: "#38bdf8" }}>Orders</Text>
          <Text style={styles.value}>{data.total_orders}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={{ color: "#f472b6" }}>Products</Text>
          <Text style={styles.value}>{data.total_products}</Text>
        </View>

        <View style={styles.card}>
          <Text style={{ color: "#f97316" }}>Low Stock</Text>
          <Text style={styles.value}>{data.low_stock}</Text>
        </View>
      </View>

      {/* ===== SALES ===== */}
      <View style={styles.box}>
        <Text style={styles.title}>Sales — Last 7 Days</Text>

        {sales.map((item, i) => (
          <Text key={i} style={styles.text}>
            {item.day} : Rs. {item.sales}
          </Text>
        ))}
      </View>

      {/* ===== TOP PRODUCTS ===== */}
      <View style={styles.box}>
        <Text style={styles.title}>Top Products</Text>

        {topProducts.length > 0 ? (
          topProducts.map((p, i) => (
            <Text key={i} style={styles.text}>
              {p.name} ({p.total_sold})
            </Text>
          ))
        ) : (
          <Text style={{ color: "#94a3b8" }}>No data</Text>
        )}
      </View>

      {/* ===== RECENT SALES ===== */}
      <View style={styles.box}>
        <Text style={styles.title}>Recent Sales</Text>

        {recent.length > 0 ? (
          recent.map((item, i) => (
            <Text key={i} style={styles.text}>
              {item.customer_name} — Rs. {item.total_price}
            </Text>
          ))
        ) : (
          <Text style={{ color: "#94a3b8" }}>No recent sales</Text>
        )}
      </View>

    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 15,
  },

  header: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },

  sub: {
    color: "#94a3b8",
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#1e293b",
    width: "48%",
    padding: 15,
    borderRadius: 12,
  },

  value: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  box: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  title: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 10,
  },

  text: {
    color: "#e2e8f0",
    marginBottom: 5,
  },
});