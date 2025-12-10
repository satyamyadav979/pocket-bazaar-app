import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useCart } from '../src/store/CartContext';
import { Order } from '../src/types';

const ORDERS_KEY = 'pb_orders';

export default function CheckoutScreen() {
  const { cart, total, clearCart } = useCart();
  const router = useRouter();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const placeOrder = async () => {
    if (!name.trim() || !address.trim() || !phone.trim()) {
      Alert.alert('Missing info', 'Please fill all fields.');
      return;
    }

    if (cart.length === 0) {
      Alert.alert('Cart empty', 'Add items before checking out.');
      return;
    }

    setSubmitting(true);
    try {
      const order: Order = {
        id: `order-${Date.now()}`,
        name: name.trim(),
        address: address.trim(),
        phone: phone.trim(),
        items: cart,
        total,
        placedAt: new Date().toISOString(),
      };

      const existing = await AsyncStorage.getItem(ORDERS_KEY);
      const orders = existing ? (JSON.parse(existing) as Order[]) : [];
      orders.push(order);

      await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      await clearCart();

      Alert.alert('Success', 'Order placed successfully.', [
        { text: 'View Orders', onPress: () => router.replace('/orders') },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Could not place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text style={styles.heading}>Checkout</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Items: {cart.length}</Text>
          <Text style={styles.summaryLabel}>Total: ₹ {total.toFixed(2)}</Text>
        </View>

        <TextInput
          placeholder="Full name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          placeholder="Address"
          value={address}
          onChangeText={setAddress}
          style={styles.input}
          multiline
        />
        <TextInput
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
          style={styles.input}
          keyboardType="phone-pad"
        />

        <Pressable
          style={[styles.btn, submitting && styles.btnDisabled]}
          onPress={placeOrder}
          disabled={submitting}
        >
          <Text style={styles.btnText}>{submitting ? 'Placing Order...' : 'Place Order'}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 10,
  },
  summaryLabel: { fontWeight: '700' },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  btn: {
    backgroundColor: '#111',
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 4,
  },
  btnDisabled: { opacity: 0.7 },
  btnText: { color: '#fff', fontWeight: '700' },
});

