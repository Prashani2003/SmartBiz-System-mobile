import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import API from "../services/api";

export default function InvoiceScreen({ route }) {
  const { id } = route.params;
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await API.get(`/orders/${id}`);
      setOrder(res.data);
    } catch (err) {}
  };

  if (!order) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Invoice</Text>

      <Text style={styles.text}>Order ID: {id}</Text>
      <Text style={styles.text}>Customer: {order.customer}</Text>
      <Text style={styles.text}>Total: Rs. {order.total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617", padding: 20 },
  title: { color: "#60a5fa", fontSize: 22, marginBottom: 10 },
  text: { color: "#fff" },
});