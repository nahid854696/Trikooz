import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data';

interface CategorySectionProps {
  onViewAll: () => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ onViewAll }) => {
  return (
    <section id="collections" className="py-24 bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 mb-2">Categories</h2>
            <h3 className="text-4xl font-extrabold dark:text-white">SHOP BY STYLE</h3>
          </div>
          <button 
            onClick={onViewAll}
            className="text-sm font-bold border-b-2 border-black dark:border-white pb-1 dark:text-white uppercase tracking-widest hover:opacity-50 transition-opacity"
          >
            VIEW ALL CATEGORIES
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[450px] overflow-hidden cursor-pointer"
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h4 className="text-2xl font-bold text-white mb-2">{category.name}</h4>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  Explore our {category.name.toLowerCase()} collection
                </p>
                <div className="w-12 h-0.5 bg-white mt-4 transition-all duration-300 group-hover:w-full"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
