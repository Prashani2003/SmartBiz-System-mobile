import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function CustomDrawer({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* LOGO */}
      <Text style={styles.logo}>SmartBiz</Text>

      {/* MENU */}
      <TouchableOpacity onPress={() => navigation.navigate("Dashboard")}>
        <Text style={styles.item}>📊 Dashboard</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Orders")}>
        <Text style={styles.item}>🛒 Orders</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Products")}>
        <Text style={styles.item}>📦 Products</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("AITools")}>
        <Text style={styles.item}>🤖 AI Tools</Text>
      </TouchableOpacity>

      {/* BOTTOM */}
      <View style={styles.bottom}>
        <Text style={styles.admin}>Admin</Text>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },
  logo: {
    color: "#60a5fa",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
  },
  item: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 20,
  },
  bottom: {
    marginTop: "auto",
  },
  admin: {
    color: "#94a3b8",
    marginBottom: 10,
  },
  logout: {
    color: "#f87171",
    fontWeight: "bold",
  },
});