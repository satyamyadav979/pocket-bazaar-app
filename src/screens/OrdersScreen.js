import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function OrdersScreen() {
const [orders, setOrders] = useState([]);


useEffect(() => {
loadOrders();
}, []);


const loadOrders = async () => {
const data = await AsyncStorage.getItem('orders');
if (data) setOrders(JSON.parse(data));
};


return (
<View style={styles.container}>
<Text style={styles.heading}>Order History</Text>


<FlatList
data={orders}
keyExtractor={(item, index) => index.toString()}
renderItem={({ item }) => (
<View style={styles.box}>
<Text>Name: {item.name}</Text>
<Text>Phone: {item.phone}</Text>
<Text>Address: {item.address}</Text>
<Text>Date: {item.date}</Text>
</View>
)}
/>
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 10 },
heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
box: { backgroundColor: '#ccc', padding: 10, marginBottom: 10 },
});