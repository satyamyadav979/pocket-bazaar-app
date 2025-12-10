import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import axios from 'axios';


export default function ProductListScreen({ navigation }) {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
fetchProducts();
}, []);


const fetchProducts = async () => {
const response = await axios.get('https://fakestoreapi.com/products');
setProducts(response.data);
setLoading(false);
};


return (
<View style={styles.container}>
<Text style={styles.heading}>Pocket Bazaar</Text>


{loading ? (
<Text>Loading...</Text>
) : (
<FlatList
data={products}
keyExtractor={(item) => item.id.toString()}
renderItem={({ item }) => (
<TouchableOpacity
style={styles.card}
onPress={() => navigation.navigate('Details', { product: item })}
>
<Image source={{ uri: item.image }} style={styles.image} />
<Text numberOfLines={1}>{item.title}</Text>
<Text>₹ {item.price}</Text>
</TouchableOpacity>
)}
/>
)}


<TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
<Text style={{ color: 'white' }}>Go To Cart</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 10 },
heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
card: { backgroundColor: '#eee', padding: 10, marginBottom: 10 },
image: { width: 70, height: 70, alignSelf: 'center' },
cartBtn: { backgroundColor: 'black', padding: 12, alignItems: 'center' },
});