import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function ProductDetailsScreen({ route }) {
const { product } = route.params;
const [cart, setCart] = useState([]);


useEffect(() => {
loadCart();
}, []);


const loadCart = async () => {
const data = await AsyncStorage.getItem('cart');
if (data) setCart(JSON.parse(data));
};


const addToCart = async () => {
let updatedCart = [...cart];
const index = updatedCart.findIndex((item) => item.product.id === product.id);


if (index !== -1) {
updatedCart[index].quantity += 1;
} else {
updatedCart.push({ product, quantity: 1 });
}


setCart(updatedCart);
await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
Alert.alert('Success', 'Product added to cart');
};


return (
<ScrollView style={styles.container}>
<Image source={{ uri: product.image }} style={styles.image} />
<Text style={styles.title}>{product.title}</Text>
<Text style={styles.price}>₹ {product.price}</Text>
<Text>{product.description}</Text>


<TouchableOpacity style={styles.btn} onPress={addToCart}>
<Text style={styles.btnText}>Add To Cart</Text>
</TouchableOpacity>
</ScrollView>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 10 },
image: { width: '100%', height: 250 },
title: { fontSize: 20, fontWeight: 'bold', marginVertical: 5 },
price: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
btn: { backgroundColor: 'black', padding: 12, marginTop: 15, alignItems: 'center' },
btnText: { color: 'white' },
});