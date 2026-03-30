import React, { useState } from "react";
import {
    View,
    TextInput,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import API from "../services/api";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await API.post("/auth/login", { email, password });

            console.log(res.data);
            alert("Login success");
            navigation.replace("Dashboard");
        } catch (err) {
            console.log(err.response?.data || err.message);
            alert("Login failed");
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>SmartBiz Login</Text>

                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#aaa"
                    style={styles.input}
                    onChangeText={setEmail}
                />

                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#aaa"
                    secureTextEntry
                    style={styles.input}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.button} onPress={login}>
                    <Text style={styles.buttonText}>LOGIN</Text>
                </TouchableOpacity>

                <Text
                    style={styles.link}
                    onPress={() => navigation.navigate("Register")}
                >
                    Don't have an account? Register
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f172a",
        justifyContent: "center",
        padding: 20,
    },
    card: {
        backgroundColor: "#1e293b",
        padding: 20,
        borderRadius: 12,
        elevation: 5,
    },
    title: {
        fontSize: 22,
        color: "#60a5fa",
        textAlign: "center",
        marginBottom: 20,
        fontWeight: "bold",
    },
    input: {
        backgroundColor: "#334155",
        color: "#fff",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
    },
    button: {
        backgroundColor: "#3b82f6",
        padding: 12,
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
    },
    link: {
        color: "#60a5fa",
        textAlign: "center",
        marginTop: 15,
    },
});