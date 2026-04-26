import React from 'react';
import { Send } from 'lucide-react';

const Newsletter: React.FC = () => {
  return (
    <section className="py-24 bg-black text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-900 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-gray-500 mb-6">Join the Inner Circle</h2>
          <h3 className="text-4xl md:text-6xl font-extrabold mb-8">GET 15% OFF YOUR FIRST ORDER</h3>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Subscribe to receive updates, access to exclusive deals, and more. We only send the good stuff.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 bg-white/5 border border-white/20 px-6 py-4 focus:outline-none focus:border-white transition-colors text-sm font-bold tracking-widest"
            />
            <button className="bg-white text-black px-8 py-4 font-bold text-xs tracking-[0.2em] hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
              SUBSCRIBE <Send className="w-4 h-4" />
            </button>
          </form>
          
          <p className="mt-8 text-[10px] text-gray-500 tracking-widest uppercase">
            By subscribing, you agree to our Privacy Policy and Terms of Service.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
