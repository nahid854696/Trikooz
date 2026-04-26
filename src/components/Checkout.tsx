import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Truck, ShieldCheck, MapPin, Phone, User } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onPlaceOrder: (details: any) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ isOpen, onClose, items, onPlaceOrder }) => {
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'cod'>('cod');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Dhaka'
  });

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlaceOrder({ ...formData, payment_method: paymentMethod });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden flex flex-col md:flex-row h-full md:h-auto md:max-h-[90vh]"
          >
            {/* Left: Shipping Form */}
            <div className="flex-1 p-8 md:p-12 overflow-y-auto">
              <button onClick={onClose} className="absolute top-4 left-4 md:hidden">
                <X className="w-6 h-6" />
              </button>
              
              <h2 className="text-2xl font-black dark:text-white uppercase tracking-tighter mb-8">Checkout</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 border-b pb-2 dark:border-zinc-800 flex items-center gap-2">
                    <Truck className="w-3 h-3" /> Shipping Information
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Ex: Rahim Uddin"
                          className="w-full bg-gray-50 dark:bg-zinc-900 border-none pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="Ex: 01712345678"
                          className="w-full bg-gray-50 dark:bg-zinc-900 border-none pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Delivery Address</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-6 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <textarea 
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          placeholder="House, Road, Area"
                          rows={3}
                          className="w-full bg-gray-50 dark:bg-zinc-900 border-none pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 border-b pb-2 dark:border-zinc-800 flex items-center gap-2">
                    <CreditCard className="w-3 h-3" /> Payment Method
                  </h3>
                  <div className="flex flex-col gap-3">
                    {/* COD Option */}
                    <div 
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-4 border-2 transition-all flex items-center justify-between cursor-pointer ${
                        paymentMethod === 'cod' ? 'border-black dark:border-white bg-gray-50 dark:bg-zinc-900' : 'border-gray-100 dark:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-200 dark:bg-zinc-800 rounded flex items-center justify-center">
                          <Truck className="w-4 h-4 dark:text-white" />
                        </div>
                        <div>
                          <span className="text-xs font-bold dark:text-white block">Cash on Delivery</span>
                          <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Pay when you receive the product</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 ${paymentMethod === 'cod' ? 'border-4 border-black dark:border-white' : 'border-gray-300'}`}></div>
                    </div>

                    {/* bKash Option */}
                    <div 
                      onClick={() => setPaymentMethod('bkash')}
                      className={`p-4 border-2 transition-all flex items-center justify-between cursor-pointer ${
                        paymentMethod === 'bkash' ? 'border-black dark:border-white bg-gray-50 dark:bg-zinc-900' : 'border-gray-100 dark:border-zinc-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#e2136e] rounded flex items-center justify-center">
                          <span className="text-white text-[10px] font-bold">bKash</span>
                        </div>
                        <div>
                          <span className="text-xs font-bold dark:text-white block">bKash Checkout</span>
                          <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Instant digital payment</span>
                        </div>
                      </div>
                      <div className={`w-4 h-4 rounded-full border-2 ${paymentMethod === 'bkash' ? 'border-4 border-black dark:border-white' : 'border-gray-300'}`}></div>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-black dark:bg-white dark:text-black text-white py-5 font-bold text-xs tracking-[0.2em] uppercase mt-8 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3"
                >
                  {paymentMethod === 'bkash' ? 'PAY WITH BKASH' : 'PLACE ORDER'} ৳{(total + deliveryFee).toLocaleString()}
                </button>
              </form>
              
              <div className="mt-8 flex items-center justify-center gap-4 text-gray-400">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest">
                  <ShieldCheck className="w-3 h-3" /> Secure Payment
                </div>
                <div className="w-px h-3 bg-gray-200 dark:bg-zinc-800"></div>
                <div className="text-[10px] font-bold uppercase tracking-widest">SSL Commerz</div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="w-full md:w-[360px] bg-gray-50 dark:bg-zinc-900 p-8 border-l dark:border-zinc-800 flex flex-col overflow-y-auto">
              <button onClick={onClose} className="hidden md:block absolute top-4 right-4 p-2 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <X className="w-6 h-6 dark:text-white" />
              </button>
              
              <h3 className="text-sm font-bold dark:text-white uppercase tracking-widest mb-8">Order Summary</h3>
              
              <div className="flex-1 space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-20 bg-white dark:bg-black flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-bold dark:text-white uppercase line-clamp-1">{item.name}</h4>
                      <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">{item.category}</p>
                      <p className="text-xs font-bold mt-2 dark:text-white">৳{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 pt-6 border-t dark:border-zinc-800">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500 uppercase tracking-widest">Subtotal</span>
                  <span className="font-bold dark:text-white">৳{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500 uppercase tracking-widest">Shipping</span>
                  <span className="font-bold dark:text-white">৳{deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-4 border-t dark:border-zinc-800">
                  <span className="text-sm font-bold dark:text-white uppercase tracking-[0.2em]">Total</span>
                  <span className="text-xl font-black dark:text-white">৳{(total + deliveryFee).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Checkout;
