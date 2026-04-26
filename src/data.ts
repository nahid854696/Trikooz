import { Product, Category } from './types';

export const categories: Category[] = [
  { 
    id: '1', 
    name: 'Shirts', 
    slug: 'shirts', 
    image: '/category-shirts.jpg',
    description: 'From classic Oxfords to modern linen, discover shirts tailored for every occasion.'
  },
  { 
    id: '2', 
    name: 'Pants', 
    slug: 'pants', 
    image: '/category-pants.jpg',
    description: 'Tailored trousers and casual chinos designed with precision and comfort in mind.'
  },
  { 
    id: '3', 
    name: 'New Arrivals', 
    slug: 'new-arrivals', 
    image: '/new-arrivals.jpg',
    description: 'Explore the latest pieces from our Spring/Summer 2024 collection.'
  },
  { 
    id: '4', 
    name: 'Best Sellers', 
    slug: 'best-sellers', 
    image: '/best-sellers.jpg',
    description: 'The most coveted TRIKO essentials, as chosen by our global community.'
  },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Minimalist Oxford Shirt',
    price: 8900,
    category: 'Shirts',
    image: '/product-oxford.jpg',
    rating: 4.8,
    description: 'A classic Oxford shirt tailored for a modern fit. Made from 100% organic cotton.'
  },
  {
    id: 'p2',
    name: 'Chino Trousers Slacks',
    price: 12000,
    category: 'Pants',
    image: '/product-chinos.jpg',
    rating: 4.9,
    description: 'Versatile chinos that transition perfectly from the office to the weekend.'
  },
  {
    id: 'p3',
    name: 'Premium Linen Shirt',
    price: 9500,
    category: 'Shirts',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    description: 'Breathable linen shirt in a crisp white finish. Perfect for warm weather.'
  },
  {
    id: 'p4',
    name: 'Slim Fit Denim',
    price: 11000,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    description: 'Premium raw denim with a hint of stretch for all-day comfort.'
  },
  {
    id: 'p5',
    name: 'Cuban Collar Shirt',
    price: 7500,
    category: 'Shirts',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    description: 'Relaxed fit Cuban collar shirt with a sophisticated pattern.'
  },
  {
    id: 'p6',
    name: 'Tailored Wool Trousers',
    price: 18000,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    description: 'Luxury wool trousers for the ultimate formal look.'
  },
  {
    id: 'p7',
    name: 'Silk Blend Shirt',
    price: 14500,
    category: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    description: 'Exquisite silk blend shirt for high-end occasions.'
  },
  {
    id: 'p8',
    name: 'Cargo Joggers',
    price: 9500,
    category: 'Best Sellers',
    image: 'https://images.unsplash.com/photo-1517441551197-00985226456f?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    description: 'Modern cargo joggers with multiple pockets and elasticated cuffs.'
  },
  {
    id: 'p9',
    name: 'Oversized Wool Coat',
    price: 24000,
    category: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    description: 'A statement piece for winter. Oversized fit with premium wool blend.'
  },
  {
    id: 'p10',
    name: 'Leather Chelsea Boots',
    price: 18500,
    category: 'Best Sellers',
    image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    description: 'Handcrafted leather boots with elastic side panels and pull tabs.'
  },
  {
    id: 'p11',
    name: 'Graphic Cotton Tee',
    price: 3500,
    category: 'Shirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    description: 'Soft organic cotton tee featuring a minimalist TRIKO logo.'
  },
  {
    id: 'p12',
    name: 'Relaxed Drawstring Pants',
    price: 8500,
    category: 'Pants',
    image: 'https://images.unsplash.com/photo-1506629082925-63bad1f59ad2?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    description: 'Combining comfort and style with a relaxed fit and adjustable waist.'
  }
];
