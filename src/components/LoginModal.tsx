import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, ArrowRight } from 'lucide-react';
import { API_CONFIG } from '../config';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: {name: string, email: string}) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSocialLogin = (platform: 'Google' | 'Facebook') => {
    setLoading(true);
    setError('');
    
    // Simulate OAuth Popup Delay
    setTimeout(() => {
      const mockUser = {
        name: platform === 'Google' ? 'John Google' : 'Mark Facebook',
        email: `${platform.toLowerCase()}user@example.com`
      };
      setLoading(false);
      onLoginSuccess(mockUser);
      onClose();
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isSignUp ? '/register.php' : '/login.php';
    const payload = isSignUp 
      ? { full_name: fullName, email, password }
      : { email, password };

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-API-KEY': API_CONFIG.BACKEND_KEY
        },
        body: JSON.stringify(payload)
      }).catch(() => null);

      if (response && response.ok) {
        const result = await response.json();
        onLoginSuccess({ name: result.user?.full_name || fullName, email });
        onClose();
      } else {
        // Fallback for demo
        setTimeout(() => {
          onLoginSuccess({ name: isSignUp ? fullName : 'Demo User', email });
          onClose();
        }, 1000);
      }
    } catch (err) {
      setError('Connection error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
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
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <div className="text-xl font-extrabold tracking-tighter dark:text-white mb-2">
                  TRI<span className="text-gray-400 font-light italic">KO</span>
                </div>
                <h2 className="text-2xl font-bold dark:text-white uppercase tracking-tight">
                  {isSignUp ? 'Create an Account' : 'Welcome Back'}
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                  {isSignUp 
                    ? 'Join our community of modern men.' 
                    : 'Enter your details to access your account.'}
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest"
                  >
                    {error}
                  </motion.div>
                )}
                
                <AnimatePresence mode="wait">
                  {isSignUp && (
                    <motion.div 
                      key="signup-field"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-1 overflow-hidden"
                    >
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-gray-50 dark:bg-zinc-800 border-none px-4 py-3 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-gray-50 dark:bg-zinc-800 border-none pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Password</label>
                    {!isSignUp && (
                      <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white">Forgot?</a>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-gray-50 dark:bg-zinc-800 border-none pl-11 pr-4 py-3 text-sm focus:ring-2 focus:ring-black dark:focus:ring-white transition-all dark:text-white"
                    />
                  </div>
                </div>

                <button 
                  disabled={loading}
                  className="w-full bg-black dark:bg-white dark:text-black text-white py-4 font-bold text-xs tracking-[0.2em] uppercase mt-6 flex items-center justify-center gap-2 hover:bg-zinc-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Log In')} <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-8">
                <div className="relative flex items-center justify-center mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-100 dark:border-zinc-800"></div>
                  </div>
                  <span className="relative px-4 bg-white dark:bg-zinc-900 text-[10px] font-bold uppercase tracking-widest text-gray-400">Or continue with</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    disabled={loading}
                    onClick={() => handleSocialLogin('Google')}
                    className="flex items-center justify-center gap-2 py-3 border border-gray-100 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors group disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span className="text-xs font-bold dark:text-white group-hover:text-black dark:group-hover:text-white">Google</span>
                  </button>
                  <button 
                    disabled={loading}
                    onClick={() => handleSocialLogin('Facebook')}
                    className="flex items-center justify-center gap-2 py-3 border border-gray-100 dark:border-zinc-800 hover:bg-[#1877F2] hover:border-[#1877F2] transition-colors group disabled:opacity-50"
                  >
                    <svg className="w-4 h-4 fill-[#1877F2] group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    <span className="text-xs font-bold dark:text-white group-hover:text-white">Facebook</span>
                  </button>
                </div>
              </div>

              <p className="text-center mt-10 text-sm text-gray-500">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button 
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="font-bold text-black dark:text-white hover:underline"
                >
                  {isSignUp ? 'Log In' : 'Sign Up'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
