import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import API from "../services/api";

export default function OrderDetailsScreen({ route }) {
    const { id } = route.params;
    const [order, setOrder] = useState(null);

    useEffect(() => {
        fetchOrder();
    }, []);

    const fetchOrder = async () => {
        try {
            const res = await API.get(`/orders/${id}`);
            setOrder(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    if (!order) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Order Details</Text>

            <Text style={styles.text}>Customer: {order.customer}</Text>
            <Text style={styles.text}>Total: Rs. {order.total}</Text>

            <Text style={styles.subtitle}>Items:</Text>

            {order.items?.map((item, index) => (
                <Text key={index} style={styles.text}>
                    - {item.name} x {item.qty}
                </Text>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#020617", padding: 20 },
    title: { color: "#60a5fa", fontSize: 22, marginBottom: 10 },
    subtitle: { color: "#fff", marginTop: 10 },
    text: { color: "#fff" },
});