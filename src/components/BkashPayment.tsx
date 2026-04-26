import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Phone } from 'lucide-react';

interface BkashPaymentProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  onSuccess: () => void;
}

const BkashPayment: React.FC<BkashPaymentProps> = ({ isOpen, amount, onClose, onSuccess }) => {
  const [step, setStep] = useState(1); // 1: Number, 2: OTP, 3: PIN
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (step < 3) setStep(step + 1);
      else onSuccess();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="relative w-full max-w-[360px] bg-[#e2136e] rounded-xl overflow-hidden shadow-2xl"
          >
            {/* bKash Header */}
            <div className="bg-white p-4 flex justify-between items-center">
              <img src="https://www.logo.wine/a/logo/BKash/BKash-Logo.wine.svg" alt="bkash" className="h-10" />
              <button onClick={onClose} className="text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 text-white text-center">
              <div className="mb-6">
                <p className="text-sm opacity-80 uppercase tracking-widest font-bold mb-1">Total Amount</p>
                <h3 className="text-3xl font-black">৳{amount.toLocaleString()}</h3>
              </div>

              {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                  <p className="text-sm font-medium">Your bKash Account Number</p>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="01XXXXXXXXX"
                      className="w-full bg-white text-black py-4 pl-12 pr-4 rounded-lg focus:outline-none font-bold tracking-widest"
                    />
                  </div>
                  <div className="text-[10px] opacity-70 leading-tight">
                    By clicking on confirm, you are agreeing to the terms & conditions of bKash.
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                  <p className="text-sm font-medium">Enter 6-digit OTP sent to your phone</p>
                  <input 
                    type="text" 
                    placeholder="1 2 3 4 5 6"
                    className="w-full bg-white text-black py-4 px-4 rounded-lg text-center text-2xl font-black tracking-[0.5em] focus:outline-none"
                  />
                  <button className="text-[10px] uppercase font-bold tracking-widest underline">Resend OTP</button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                  <p className="text-sm font-medium">Enter your bKash PIN</p>
                  <input 
                    type="password" 
                    placeholder="* * * * *"
                    className="w-full bg-white text-black py-4 px-4 rounded-lg text-center text-2xl tracking-[0.5em] focus:outline-none"
                  />
                </div>
              )}

              <button 
                onClick={handleNext}
                disabled={loading}
                className="w-full bg-black text-white mt-8 py-4 rounded-lg font-bold uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  step === 3 ? 'PAY NOW' : 'CONFIRM'
                )}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 opacity-50 text-[10px] uppercase font-bold tracking-widest">
                <ShieldCheck className="w-3 h-3" />
                Secure Payment
              </div>
            </div>

            <div className="bg-[#b30d55] py-3 text-center">
              <p className="text-[10px] text-white/50 font-bold tracking-widest uppercase">16247</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BkashPayment;
