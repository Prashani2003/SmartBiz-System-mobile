import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import API from "../services/api";

export default function AIScreen() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await API.post("/ai", {
        question: query,
      });

      setResponse(res.data.answer);

    } catch (err) {
      console.log(err);
      setResponse("Error generating insights. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* TITLE */}
      <Text style={styles.title}>AI Insights</Text>

      {/* DESCRIPTION */}
      <Text style={styles.desc}>
        Ask questions about your business in natural language.{"\n\n"}
        - How did I perform last month?{"\n"}
        - What were my top 5 selling items?{"\n"}
        - Write a thank-you email{"\n"}
        - Create a Facebook post
      </Text>

      {/* INPUT CARD */}
      <View style={styles.card}>

        <TextInput
          placeholder="Ask AI"
          placeholderTextColor="#94a3b8"
          multiline
          numberOfLines={4}
          value={query}
          onChangeText={setQuery}
          style={styles.input}
        />

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>GENERATE INSIGHTS</Text>
          )}
        </TouchableOpacity>

        {/* RESPONSE */}
        {response ? (
          <View style={styles.responseBox}>
            <Text style={styles.responseTitle}>AI Response:</Text>
            <Text style={styles.responseText}>{response}</Text>
          </View>
        ) : null}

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

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },

  desc: {
    color: "#94a3b8",
    marginBottom: 15,
    lineHeight: 20,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 12,
  },

  input: {
    backgroundColor: "#0f172a",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
    height: 100,
    textAlignVertical: "top",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#4ade80",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },

  responseBox: {
    marginTop: 15,
    backgroundColor: "#020617",
    padding: 12,
    borderRadius: 10,
  },

  
  responseTitle: {
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 5,
  },

  responseText: {
    color: "#e2e8f0",
  },
});