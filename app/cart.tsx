import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useCart } from '../src/store/CartContext';

export default function CartScreen() {
  const { cart, updateQuantity, removeFromCart, total, itemCount } = useCart();

  const renderItem = ({ item }: { item: (typeof cart)[number] }) => {
    // Guard against any bad cart data
    if (!item || !item.product) return null;

    return (
      <View style={styles.item}>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={2} style={styles.title}>
            {item.product.title}
          </Text>
          <Text style={styles.price}>₹ {item.product.price.toFixed(2)}</Text>
        </View>
        <View style={styles.qtyRow}>
          <Pressable onPress={() => updateQuantity(item.product.id, -1)} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>-</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{item.quantity}</Text>
          <Pressable onPress={() => updateQuantity(item.product.id, 1)} style={styles.qtyBtn}>
            <Text style={styles.qtyText}>+</Text>
          </Pressable>
        </View>
        <Pressable onPress={() => removeFromCart(item.product.id)}>
          <Text style={styles.remove}>Remove</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Your Cart ({itemCount})</Text>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text>Your cart is empty.</Text>
          <Link href="/" asChild>
            <Pressable style={styles.shopBtn}>
              <Text style={styles.shopText}>Browse Products</Text>
            </Pressable>
          </Link>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => (item?.product ? String(item.product.id) : String(index))}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 16 }}
          />

          <View style={styles.footer}>
            <Text style={styles.total}>Total: ₹ {total.toFixed(2)}</Text>
            <Link href="/checkout" asChild>
              <Pressable style={styles.checkoutBtn}>
                <Text style={styles.checkoutText}>Proceed to Checkout</Text>
              </Pressable>
            </Link>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  item: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
    marginBottom: 10,
    gap: 6,
  },
  title: { fontWeight: '700' },
  price: { fontWeight: '600' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { color: '#fff', fontWeight: '700' },
  qtyValue: { minWidth: 20, textAlign: 'center' },
  remove: { color: '#c00', fontWeight: '600' },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12, gap: 8 },
  total: { fontSize: 18, fontWeight: '700' },
  checkoutBtn: {
    backgroundColor: '#111',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  checkoutText: { color: '#fff', fontWeight: '700' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  shopBtn: {
    backgroundColor: '#111',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  shopText: { color: '#fff', fontWeight: '700' },
});

