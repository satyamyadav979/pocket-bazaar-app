import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';


import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrdersScreen from '../screens/OrdersScreen';


const Stack = createStackNavigator();


export default function StackNavigator() {
return (
<Stack.Navigator>
<Stack.Screen name="Products" component={ProductListScreen} />
<Stack.Screen name="Details" component={ProductDetailsScreen} />
<Stack.Screen name="Cart" component={CartScreen} />
<Stack.Screen name="Checkout" component={CheckoutScreen} />
<Stack.Screen name="Orders" component={OrdersScreen} />
</Stack.Navigator>
);
}