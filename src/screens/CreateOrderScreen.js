import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from "react-native";
import API from "../services/api";

export default function CreateOrderScreen() {
  const [customerName, setCustomerName] = useState("");
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [total, setTotal] = useState(0);

  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addProduct = (product) => {
    const existing = selectedProducts.find((p) => p.id === product.id);

    if (existing) {
      setSelectedProducts(
        selectedProducts.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        )
      );
    } else {
      setSelectedProducts([...selectedProducts, { ...product, quantity: 1 }]);
    }

    setModalVisible(false);
  };

  useEffect(() => {
    const newTotal = selectedProducts.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0
    );
    setTotal(newTotal);
  }, [selectedProducts]);

  const handleSubmit = async () => {
    if (!customerName.trim()) {
      alert("Enter customer name");
      return;
    }

    try {
      await API.post("/orders", {
        customer_name: customerName,
        items: selectedProducts.map((p) => ({
          product_id: p.id,
          quantity: p.quantity,
          price: p.price,
        })),
      });

      alert("Order Created ✅");
    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };

  return (
    <View style={styles.container}>
      {/* TITLE */}
      <Text style={styles.title}>Create Order</Text>

      {/* CARD */}
      <View style={styles.card}>

        {/* CUSTOMER INPUT */}
        <View style={styles.row}>
          <TextInput
            placeholder="Customer Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={customerName}
            onChangeText={setCustomerName}
          />

          {/* DROPDOWN BUTTON */}
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setModalVisible(true)}
          >
            <Text style={{ color: "#333" }}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* TOTAL */}
        <Text style={styles.total}>
          Total: Rs. {total.toFixed(2)}
        </Text>

        {/* BUTTON */}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>CREATE ORDER</Text>
        </TouchableOpacity>

      </View>

      {/* MODAL (PRODUCT SELECT) */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>Select Product</Text>

          <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.productItem}
                onPress={() => addProduct(item)}
              >
                <Text style={{ color: "#fff" }}>
                  {item.name} - Rs. {item.price}
                </Text>
              </TouchableOpacity>
            )}
          />

          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={styles.close}
          >
            <Text style={{ color: "#fff" }}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#e5e7eb",
    padding: 20,
    borderRadius: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 6,
  },

  dropdown: {
    width: 45,
    height: 45,
    backgroundColor: "#d1d5db",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    borderRadius: 6,
  },

  total: {
    fontSize: 18,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 6,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  modal: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 10,
  },

  productItem: {
    padding: 15,
    backgroundColor: "#1e293b",
    marginBottom: 10,
    borderRadius: 8,
  },

  close: {
    marginTop: 20,
    backgroundColor: "red",
    padding: 10,
    alignItems: "center",
    borderRadius: 8,
  },
});