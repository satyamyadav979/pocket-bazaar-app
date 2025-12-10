import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import { useCart } from '../../src/store/CartContext';
import { Product } from '../../src/types';

export default function ProductDetailsScreen() {
  const params = useLocalSearchParams();
  const { addToCart, loading } = useCart();
  const [fetchedProduct, setFetchedProduct] = useState<Product | null>(null);
  const [fetching, setFetching] = useState(false);
  const productFromParam = useMemo(() => {
    if (params.product && typeof params.product === 'string') {
      try {
        return JSON.parse(decodeURIComponent(params.product)) as Product;
      } catch {
        return null;
      }
    }
    return null;
  }, [params.product]);

  const productId = params.id ? Number(params.id) : undefined;

  useEffect(() => {
    const fetchProduct = async () => {
      if (productFromParam || !productId) return;
      setFetching(true);
      try {
        const { data } = await axios.get<Product>(`https://fakestoreapi.com/products/${productId}`);
        setFetchedProduct(data);
      } catch (error) {
        setFetchedProduct(null);
      } finally {
        setFetching(false);
      }
    };

    fetchProduct();
  }, [productFromParam, productId]);

  const product = productFromParam || fetchedProduct;

  if (!product) {
    return (
      <View style={styles.center}>
        {fetching ? <ActivityIndicator /> : <Text>Product not found.</Text>}
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>₹ {product.price.toFixed(2)}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <Pressable
        style={[styles.btn, loading && styles.btnDisabled]}
        onPress={() => addToCart(product)}
        disabled={loading}
      >
        <Text style={styles.btnText}>{loading ? 'Adding...' : 'Add to Cart'}</Text>
      </Pressable>

      <Link href="/cart" asChild>
        <Pressable style={[styles.btn, styles.secondary]}>
          <Text style={styles.btnText}>Go to Cart</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  image: { width: '100%', height: 280, resizeMode: 'contain', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  price: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
  desc: { lineHeight: 20 },
  btn: {
    marginTop: 16,
    backgroundColor: '#111',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  btnDisabled: { opacity: 0.7 },
  btnText: { color: '#fff', fontWeight: '700' },
  secondary: { backgroundColor: '#333' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

