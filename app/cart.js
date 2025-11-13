import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Cart() {
  const router = useRouter();
  const { cart } = useLocalSearchParams();
  const parsedCart = cart ? JSON.parse(cart) : [];
  const total = parsedCart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cart</Text>
      <Text style={styles.email}>user@example.com</Text>

      <FlatList
        data={parsedCart}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item.emoji} {item.name}</Text>
            <Text style={styles.itemPrice}>₹{item.price}</Text>
          </View>
        )}
      />

      <Text style={styles.total}>Total: ₹{total}</Text>

      <TouchableOpacity style={styles.orderButton} onPress={() => router.back()}>
        <Text style={styles.orderText}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10 },
  email: { color: "gray", marginBottom: 20 },
  itemRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 10 },
  itemText: { fontSize: 18 },
  itemPrice: { fontSize: 18 },
  total: { fontSize: 22, fontWeight: "bold", textAlign: "right", marginVertical: 20 },
  orderButton: { backgroundColor: "#FF5733", padding: 15, borderRadius: 10, alignItems: "center" },
  orderText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});