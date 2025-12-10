import { useCallback, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { Order } from '../src/types';

const ORDERS_KEY = 'pb_orders';

export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        const data = await AsyncStorage.getItem(ORDERS_KEY);
        setOrders(data ? (JSON.parse(data) as Order[]) : []);
      };

      load();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Order History</Text>
      {orders.length === 0 ? (
        <View style={styles.empty}>
          <Text>No orders yet.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.phone}</Text>
              <Text>{item.address}</Text>
              <Text style={styles.date}>{new Date(item.placedAt).toLocaleString()}</Text>
              <Text style={styles.total}>Total: ₹ {item.total.toFixed(2)}</Text>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#f2f2f2', padding: 12, borderRadius: 10, marginBottom: 10, gap: 4 },
  name: { fontWeight: '700', fontSize: 16 },
  date: { color: '#555' },
  total: { fontWeight: '700', marginTop: 4 },
});

