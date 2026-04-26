import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  cartCount: number;
  onLoginClick: () => void;
  onCartClick: () => void;
  user: {name: string} | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode, cartCount, onLoginClick, onCartClick, user, onLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? (darkMode ? 'bg-black/80 backdrop-blur-md py-3 md:py-4' : 'bg-white/80 backdrop-blur-md py-3 md:py-4 shadow-sm')
        : 'bg-transparent py-4 md:py-6'
    }`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          <button 
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className={isScrolled || darkMode ? 'text-white' : 'text-black'} />
          </button>
          <div className={`text-2xl font-black tracking-tighter ${
            isScrolled || darkMode ? 'text-white' : 'text-black'
          }`}>
            TRI<span className="text-gray-400 font-light italic">KO</span>
          </div>
          <div className="hidden lg:flex items-center gap-6">
            {[
              { name: 'Shop', href: '#shop' },
              { name: 'Collections', href: '#collections' },
              { name: 'New Arrivals', href: '#new-arrivals' },
              { name: 'About', href: '#about' }
            ].map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className={`text-sm font-bold uppercase tracking-widest hover:opacity-50 transition-all ${
                  isScrolled || darkMode ? 'text-white' : 'text-black'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-5">
          <button onClick={toggleDarkMode} className="p-1">
            {darkMode ? (
              <Sun className="text-white w-5 h-5" />
            ) : (
              <Moon className={`${isScrolled ? 'text-black' : 'text-black'} w-5 h-5`} />
            )}
          </button>
          <div className="hidden md:flex items-center bg-gray-100/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <Search className={`w-4 h-4 ${isScrolled || darkMode ? 'text-white' : 'text-black'}`} />
            <input 
              type="text" 
              placeholder="Search..." 
              className={`bg-transparent border-none focus:ring-0 text-sm ml-2 w-32 ${
                isScrolled || darkMode ? 'placeholder:text-gray-400 text-white' : 'placeholder:text-gray-500 text-black'
              }`}
            />
          </div>
          <button className="relative" onClick={onCartClick}>
            <ShoppingBag className={`w-5 h-5 ${isScrolled || darkMode ? 'text-white' : 'text-black'}`} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          {user ? (
            <div className="flex items-center gap-4">
              <span className={`text-xs font-bold uppercase tracking-widest ${isScrolled || darkMode ? 'text-white' : 'text-black'}`}>
                Hi, {user.name.split(' ')[0]}
              </span>
              <button 
                onClick={onLogout}
                className={`text-[10px] font-bold border px-2 py-1 uppercase tracking-tighter hover:bg-white hover:text-black transition-colors ${isScrolled || darkMode ? 'text-white border-white/30' : 'text-black border-black/30'}`}
              >
                Logout
              </button>
            </div>
          ) : (
            <button className="hidden md:block" onClick={onLoginClick}>
              <User className={`w-5 h-5 ${isScrolled || darkMode ? 'text-white' : 'text-black'}`} />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="text-xl font-bold text-white">TRIKO</div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="text-white w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {[
                { name: 'Shop', href: '#shop' },
                { name: 'Collections', href: '#collections' },
                { name: 'New Arrivals', href: '#new-arrivals' },
                { name: 'About', href: '#about' }
              ].map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  className="text-4xl font-black text-white hover:text-gray-400 transition-colors uppercase tracking-tighter"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-white/10 flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white">
                <User /> <span>Account</span>
              </div>
              <div className="text-gray-500 text-sm">© 2024 GOOD LUCK SHOES</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
