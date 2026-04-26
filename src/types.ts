export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Shirts' | 'Pants' | 'New Arrivals' | 'Best Sellers';
  image: string;
  rating: number;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id?: number;
  customer_name: string;
  phone: string;
  address: string;
  total_amount: number;
  payment_method: 'bkash' | 'cod';
  items: CartItem[];
}
