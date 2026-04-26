import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductGrid from './components/ProductGrid';
import FeaturedCollection from './components/FeaturedCollection';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import BkashPayment from './components/BkashPayment';
import CategoryExplorer from './components/CategoryExplorer';
import { Product, CartItem } from './types';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isBkashOpen, setIsBkashOpen] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(false);
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const [pendingOrder, setPendingOrder] = useState<any>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollProgress = document.getElementById('scroll-progress');
      if (scrollProgress) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = `${progress}%`;
      }
    };
    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handlePlaceOrder = async (details: any) => {
    if (details.payment_method === 'cod') {
      // Direct success for COD
      alert('Order placed successfully! You will pay ৳' + (cart.reduce((s, i) => s + (i.price * i.quantity), 0) + 100).toLocaleString() + ' upon delivery.');
      setCart([]);
      setIsCheckoutOpen(false);
    } else {
      // Proceed to bKash for 'bkash' method
      setPendingOrder(details);
      setIsCheckoutOpen(false);
      setIsBkashOpen(true);
    }
  };

  const handleBkashSuccess = async () => {
    // Here we would call backend/orders.php
    alert('Payment Successful! Your order has been placed.');
    setCart([]);
    setIsBkashOpen(false);
    setPendingOrder(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen font-['Montserrat',sans-serif] ${darkMode ? 'bg-black text-white' : 'bg-white text-black'} transition-colors duration-300`}>
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onLoginClick={() => setIsLoginOpen(true)}
        onCartClick={() => setIsCartOpen(true)}
        user={user}
        onLogout={() => setUser(null)}
      />
      
      <main>
        <Hero />
        
        <CategorySection onViewAll={() => setIsExplorerOpen(true)} />
        
        <ProductGrid onAddToCart={addToCart} />
        
        <FeaturedCollection />
        
        <Reviews />
        
        <Newsletter />
      </main>
      
      <Footer />

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLoginSuccess={(userData) => setUser(userData)}
      />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <Checkout 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        items={cart}
        onPlaceOrder={handlePlaceOrder}
      />

      <BkashPayment 
        isOpen={isBkashOpen} 
        onClose={() => setIsBkashOpen(false)} 
        amount={cart.reduce((s, i) => s + (i.price * i.quantity), 0) + 100}
        onSuccess={handleBkashSuccess}
      />

      <CategoryExplorer 
        isOpen={isExplorerOpen} 
        onClose={() => setIsExplorerOpen(false)} 
      />
      
      {/* Scroll Indicator for progress? Optional but nice for UX */}
      <div className="fixed bottom-0 left-0 h-1 bg-yellow-500 z-[100] transition-all duration-300" style={{ width: '0%' }} id="scroll-progress"></div>
    </div>
  );
}

export default App;
