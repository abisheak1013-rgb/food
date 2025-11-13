
import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router"; 

const foodItems = [
  { id: 1, name: "Burger", price: 150, emoji: "🍔" },
  { id: 2, name: "Pizza", price: 200, emoji: "🍕" },
  { id: 3, name: "Pasta", price: 180, emoji: "🍝" },
  { id: 4, name: "Salad", price: 120, emoji: "🥗" },
];

export default function Home() {
  const router = useRouter(); 
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.email}>user@example.com</Text>

      <FlatList
        data={foodItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>
              {item.emoji} {item.name} - ₹{item.price}
            </Text>
            <TouchableOpacity style={styles.addButton} onPress={() => addToCart(item)}>
              <Text style={styles.addText}>Add</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() =>
          router.push({
            pathname: "cart", 
            params: { cart: JSON.stringify(cart) },
          })
        }
      >
        <Text style={styles.cartText}>Go to Cart ({cart.length})</Text>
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
  addButton: { backgroundColor: "#FF5733", borderRadius: 8, padding: 8 },
  addText: { color: "#fff", fontWeight: "bold" },
  cartButton: { backgroundColor: "#FF5733", padding: 12, borderRadius: 10, alignItems: "center", marginTop: 20 },
  cartText: { color: "#fff", fontWeight: "bold" },
});







