import { Stack } from "expo-router";
import { CartProvider } from "../src/store/CartContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: true }} />
    </CartProvider>
  );
}
