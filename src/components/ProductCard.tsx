import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-zinc-900">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <div className="flex gap-2 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-white text-black py-3 text-xs font-bold flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors"
            >
              <ShoppingCart className="w-4 h-4" /> QUICK ADD
            </button>
            <button className="bg-white text-black p-3 hover:bg-black hover:text-white transition-colors">
              <Heart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {product.category === 'New Arrivals' && (
          <div className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold px-3 py-1 tracking-widest uppercase">
            New
          </div>
        )}
      </div>
      
      <div className="mt-4 flex justify-between items-start">
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
          <h4 className="text-sm font-bold dark:text-white group-hover:underline cursor-pointer">{product.name}</h4>
          <div className="flex items-center gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
            ))}
            <span className="text-[10px] text-gray-400 ml-1">{product.rating}</span>
          </div>
        </div>
        <p className="font-bold dark:text-white">৳{product.price.toLocaleString('en-IN')}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
