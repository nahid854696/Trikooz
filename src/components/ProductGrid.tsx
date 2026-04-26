import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  // Handle hash change for New Arrivals
  React.useEffect(() => {
    if (window.location.hash === '#new-arrivals') {
      setActiveCategory('New Arrivals');
    }
  }, []);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isLoading, setIsLoading] = useState(false);
  
  const categories = ['All', 'Shirts', 'Pants', 'New Arrivals', 'Best Sellers'];
  
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setVisibleCount(prev => prev + 4);
      setIsLoading(false);
    }, 800);
  };

  // Reset count when category changes
  React.useEffect(() => {
    setVisibleCount(4);
  }, [activeCategory]);

  return (
    <section id="shop" className="py-24 bg-gray-50 dark:bg-zinc-950 transition-colors duration-300">
      <div id="new-arrivals" className="absolute -top-24"></div>
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">Our Collection</h2>
          <h3 className="text-4xl font-extrabold mb-8 dark:text-white">THE ESSENTIALS</h3>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 border-b border-gray-200 dark:border-white/10 w-full max-w-2xl pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-bold tracking-widest uppercase pb-2 transition-all relative ${
                  activeCategory === cat 
                    ? 'text-black dark:text-white' 
                    : 'text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-black dark:bg-white"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {displayedProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
              />
            ))}
          </AnimatePresence>
        </motion.div>
        
        {visibleCount < filteredProducts.length && (
          <div className="mt-20 flex justify-center">
            <button 
              onClick={handleLoadMore}
              disabled={isLoading}
              className="group relative border-2 border-black dark:border-white dark:text-white px-12 py-4 font-bold text-xs tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all disabled:opacity-50 overflow-hidden"
            >
              <span className={isLoading ? 'opacity-0' : 'opacity-100'}>
                {isLoading ? 'LOADING...' : 'LOAD MORE'}
              </span>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
