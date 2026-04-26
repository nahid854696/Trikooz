import React from 'react';
import { motion } from 'framer-motion';

const FeaturedCollection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 bg-white dark:bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:flex-1"
          >
            <div className="relative aspect-square sm:aspect-[16/9] lg:aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&q=80&w=1200" 
                alt="Featured" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-[20px] border-white dark:border-zinc-900 m-8 pointer-events-none"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <span className="text-yellow-600 dark:text-yellow-500 font-bold tracking-widest text-xs uppercase">Limited Edition</span>
            <h2 className="text-5xl md:text-7xl font-extrabold dark:text-white leading-tight">THE VELVET <br /> NOIR SERIES</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed max-w-lg">
              Our most exclusive collection to date. Handcrafted using the finest Italian fabrics, the Velvet Noir series redefines contemporary formal wear with a dark, sophisticated edge.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <button className="w-full sm:w-auto bg-black dark:bg-white dark:text-black text-white px-12 py-5 font-bold text-xs tracking-[0.2em] hover:bg-zinc-800 transition-colors">
                SHOP THE SERIES
              </button>
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white dark:border-black overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="ml-6 flex flex-col justify-center">
                  <span className="text-xs font-bold dark:text-white">500+ Sold</span>
                  <span className="text-[10px] text-gray-500">In the last 24 hours</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 rotate-90 hidden xl:block select-none opacity-5">
        <span className="text-[200px] font-black tracking-tighter text-black dark:text-white whitespace-nowrap">
          PREMIUM QUALITY
        </span>
      </div>
    </section>
  );
};

export default FeaturedCollection;
