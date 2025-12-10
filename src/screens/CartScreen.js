import React, { useEffect, useState } from 'react';


export default function CartScreen({ navigation }) {
const [cart, setCart] = useState([]);


useEffect(() => {
const unsubscribe = navigation.addListener('focus', loadCart);
return unsubscribe;
}, [navigation]);


const loadCart = async () => {
const data = await AsyncStorage.getItem('cart');
if (data) setCart(JSON.parse(data));
else setCart([]);
};


const updateQuantity = async (index, type) => {
let updatedCart = [...cart];
if (type === 'inc') updatedCart[index].quantity += 1;
if (type === 'dec' && updatedCart[index].quantity > 1) updatedCart[index].quantity -= 1;
setCart(updatedCart);
await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
};


const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0).toFixed(2);


return (
<View style={styles.container}>
<Text style={styles.heading}>Your Cart</Text>


<FlatList
data={cart}
keyExtractor={(item, index) => index.toString()}
renderItem={({ item, index }) => (
<View style={styles.itemBox}>
<Text>{item.product.title}</Text>
<Text>₹ {item.product.price}</Text>
<View style={styles.row}>
<TouchableOpacity onPress={() => updateQuantity(index, 'dec')}>
<Text style={styles.btn}>-</Text>
</TouchableOpacity>
<Text>{item.quantity}</Text>
<TouchableOpacity onPress={() => updateQuantity(index, 'inc')}>
<Text style={styles.btn}>+</Text>
</TouchableOpacity>
</View>
</View>
)}
/>


<Text style={styles.total}>Total: ₹ {total}</Text>


<TouchableOpacity style={styles.checkoutBtn} onPress={() => navigation.navigate('Checkout')}>
<Text style={{ color: 'white' }}>Proceed to Checkout</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
container: { flex: 1, padding: 10 },
heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
itemBox: { backgroundColor: '#ddd', padding: 10, marginBottom: 10 },
row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
btn: { fontSize: 20, paddingHorizontal: 10 },
total: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
checkoutBtn: { backgroundColor: 'black', padding: 12, alignItems: 'center' },
});