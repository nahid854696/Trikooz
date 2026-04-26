import React from 'react';
import { Globe, Mail, MessageSquare, Share2, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-black pt-20 pb-10 border-t border-gray-100 dark:border-zinc-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="text-2xl font-black tracking-tighter dark:text-white">
              TRI<span className="text-gray-400 font-light italic">KO</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Redefining modern masculinity through premium craftsmanship and minimalist design. Founded in 2024, dedicated to the modern man.
            </p>
            <div className="flex gap-4">
              {[Globe, Mail, MessageSquare, Share2].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-gray-200 dark:border-zinc-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all dark:text-white">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 dark:text-white uppercase text-xs tracking-[0.2em]">Shop</h4>
            <ul className="space-y-4">
              {['All Products', 'Shirts', 'Pants', 'New Arrivals', 'Best Sellers'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-black dark:hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 dark:text-white uppercase text-xs tracking-[0.2em]">Information</h4>
            <ul className="space-y-4">
              {['About Us', 'Contact', 'Shipping Policy', 'Returns & Exchanges', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-black dark:hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 dark:text-white uppercase text-xs tracking-[0.2em]">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-gray-500 text-sm">123 Fashion Ave, Design District<br />New York, NY 10001</li>
              <li className="text-gray-500 text-sm">support@goodluckshoes.com</li>
              <li className="text-gray-500 text-sm">+1 (555) 000-0000</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-zinc-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-xs tracking-widest uppercase">
            © 2024 TRIKO. All Rights Reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs font-bold tracking-widest uppercase dark:text-white"
          >
            Back to top 
            <div className="w-8 h-8 border border-gray-200 dark:border-zinc-800 flex items-center justify-center group-hover:-translate-y-1 transition-transform">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
