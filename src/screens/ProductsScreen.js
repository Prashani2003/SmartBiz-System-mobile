import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";
import API from "../services/api";

export default function ProductsScreen() {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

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

  const handleOpenAdd = () => {
    setForm({ name: "", price: "", stock: "" });
    setEditingId(null);
    setOpen(true);
  };

  const handleEdit = (p) => {
    setForm({
      name: p.name,
      price: String(p.price),
      stock: String(p.stock),
    });
    setEditingId(p.id);
    setOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.stock) {
      alert("All fields required");
      return;
    }

    try {
      if (editingId) {
        await API.put(`/products/${editingId}`, form);
      } else {
        await API.post("/products", form);
      }

      setOpen(false);
      fetchProducts();
    } catch (err) {
      console.log(err);
      alert("Error saving");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* TITLE */}
      <Text style={styles.title}>Products</Text>

      {/* ADD BUTTON */}
      <TouchableOpacity style={styles.addBtn} onPress={handleOpenAdd}>
        <Text style={styles.btnText}>ADD PRODUCT</Text>
      </TouchableOpacity>

      {/* TABLE */}
      <View style={styles.table}>

        {/* HEADER */}
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>Name</Text>
          <Text style={styles.headerCell}>Price</Text>
          <Text style={styles.headerCell}>Stock</Text>
          <Text style={styles.headerCell}>Actions</Text>
        </View>

        {/* DATA */}
        {products.length > 0 ? (
          products.map((p) => (
            <View key={p.id} style={styles.row}>
              <Text style={styles.cell}>{p.name}</Text>
              <Text style={styles.cell}>Rs. {p.price}</Text>
              <Text style={styles.cell}>{p.stock}</Text>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => handleEdit(p)}
                >
                  <Text style={styles.btnText}>EDIT</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleDelete(p.id)}
                >
                  <Text style={styles.btnText}>DEL</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.noData}>No products found</Text>
        )}
      </View>

      {/* MODAL */}
      <Modal visible={open} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>
              {editingId ? "Edit Product" : "Add Product"}
            </Text>

            <TextInput
              placeholder="Name"
              style={styles.input}
              value={form.name}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />

            <TextInput
              placeholder="Price"
              style={styles.input}
              value={form.price}
              onChangeText={(text) => setForm({ ...form, price: text })}
              keyboardType="numeric"
            />

            <TextInput
              placeholder="Stock"
              style={styles.input}
              value={form.stock}
              onChangeText={(text) => setForm({ ...form, stock: text })}
              keyboardType="numeric"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setOpen(false)}>
                <Text style={{ color: "#2563eb" }}>CANCEL</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.btnText}>SAVE</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 15,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  addBtn: {
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
    alignSelf: "flex-start",
  },

  table: {
    backgroundColor: "#e5e7eb",
    borderRadius: 10,
    padding: 10,
  },

  headerRow: {
    flexDirection: "row",
    marginBottom: 5,
  },

  headerCell: {
    flex: 1,
    fontWeight: "bold",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },

  cell: {
    flex: 1,
  },

  actions: {
    flexDirection: "row",
    flex: 1,
  },

  editBtn: {
    backgroundColor: "#2563eb",
    padding: 5,
    borderRadius: 5,
    marginRight: 5,
  },

  deleteBtn: {
    backgroundColor: "red",
    padding: 5,
    borderRadius: 5,
  },

  btnText: {
    color: "#fff",
    fontSize: 12,
  },

  noData: {
    textAlign: "center",
    marginTop: 10,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
  },

  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },

  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  saveBtn: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 6,
  },
});