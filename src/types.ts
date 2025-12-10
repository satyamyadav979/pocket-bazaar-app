export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  name: string;
  address: string;
  phone: string;
  items: CartItem[];
  total: number;
  placedAt: string;
};

