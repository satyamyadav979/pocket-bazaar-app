import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function CheckoutScreen({ navigation }) {
const [name, setName] = useState('');
const [address, setAddress] = useState('');
const [phone, setPhone] = useState('');


const placeOrder = async () => {
if (!name || !address || !phone) {
Alert.alert('Error', 'All fields required');
return;
}


const order = { name, address, phone, date: new Date().toLocaleString() };
const data = await AsyncStorage.getItem('orders');
const oldOrders = data ? JSON.parse(data) : [];
oldOrders.push(order);


await AsyncStorage.setItem('orders', JSON.stringify(oldOrders));
await AsyncStorage.removeItem('cart');


Alert.alert('Success', 'Order placed successfully');
navigation.navigate('Orders');
};


return (
<View style={styles.container}>
<Text style={styles.heading}>Checkout</Text>


<TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
<TextInput style={styles.input} placeholder="Address" value={address} onChangeText={setAddress} />
<TextInput style={styles.input} placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="numeric" />


<TouchableOpacity style={styles.btn} onPress={placeOrder}>
<Text style={{ color: 'white' }}>Place Order</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 10 },
heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
input: { borderWidth: 1, marginBottom: 10, padding: 10 },
btn: { backgroundColor: 'black', padding: 12, alignItems: 'center' },
});