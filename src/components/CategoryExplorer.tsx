import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { categories } from '../data';

interface CategoryExplorerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CategoryExplorer: React.FC<CategoryExplorerProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-white dark:bg-black overflow-y-auto"
        >
          <div className="min-h-screen flex flex-col">
            {/* Header */}
            <div className="p-8 flex justify-between items-center sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-md">
              <div className="text-2xl font-black tracking-tighter dark:text-white">
                TRI<span className="text-gray-400 font-light italic">KO</span>
              </div>
              <button 
                onClick={onClose}
                className="group flex items-center gap-3 text-xs font-bold tracking-[0.3em] dark:text-white"
              >
                CLOSE 
                <div className="w-10 h-10 border border-gray-200 dark:border-zinc-800 flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
                  <X className="w-4 h-4" />
                </div>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 container mx-auto px-6 py-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-20"
              >
                <h2 className="text-[10px] font-bold tracking-[0.5em] text-gray-400 uppercase mb-4 text-center">Catalog Explorer</h2>
                <h3 className="text-5xl md:text-8xl font-black dark:text-white text-center tracking-tighter uppercase leading-none">
                  THE COLLECTIONS
                </h3>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-1 px-0 md:px-12">
                {categories.map((cat, index) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                    className="group relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden cursor-pointer"
                  >
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700"></div>
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                      <span className="text-[10px] text-white font-bold tracking-[0.4em] uppercase mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        {cat.slug}
                      </span>
                      <h4 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">
                        {cat.name}
                      </h4>
                      <p className="max-w-xs text-gray-200 text-sm leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                        {cat.description}
                      </p>
                      <div className="overflow-hidden">
                        <div className="flex items-center gap-2 text-white font-bold text-xs tracking-[0.3em] transform translate-y-full group-hover:translate-y-0 transition-transform duration-700 delay-200">
                          VIEW COLLECTION <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Decorative Border */}
                    <div className="absolute inset-4 border border-white/0 group-hover:border-white/20 transition-all duration-700 pointer-events-none"></div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-12 text-center">
              <p className="text-[10px] text-gray-400 font-bold tracking-[0.3em] uppercase">
                © 2024 TRIKO PREMIUM MALE FASHION
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CategoryExplorer;
