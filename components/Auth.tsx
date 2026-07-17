
import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onAuthSuccess: (user: User) => void;
  onBack: () => void;
  initialMode?: 'signin' | 'signup';
  message?: string;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess, onBack, initialMode = 'signin', message }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: mode === 'signup' ? name : 'John Doe',
        role: 'STUDENT'
      };
      setIsLoading(false);
      onAuthSuccess(mockUser);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {message && (
        <div className="bg-[#D9F99D]/20 text-[#1A365D] border border-[#D9F99D] p-5 rounded-3xl text-sm mb-6 text-center font-bold shadow-sm animate-pulse">
          🔍 {message}
        </div>
      )}
      <div className="bg-white rounded-[40px] shadow-2xl shadow-[#1A365D]/10 border border-gray-100 overflow-hidden">
        <div className="p-10">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-[#D9F99D] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#D9F99D]/20">
              <span className="text-[#1A365D] font-black text-2xl">U</span>
            </div>
            <h2 className="text-3xl font-black text-[#1A365D] tracking-tight mb-2">
              {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-500 font-medium">
              {mode === 'signin' 
                ? 'Sign in to track your applications' 
                : 'Join UniAid to start your journey'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#1A365D] focus:ring-0 transition-all font-medium"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#1A365D] focus:ring-0 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#1A365D] focus:ring-0 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#1A365D] text-white py-4 rounded-2xl font-black text-sm hover:bg-[#2A4A7F] transition-all shadow-xl shadow-[#1A365D]/20 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
              )}
            </button>
          </form>

          <div className="mt-10 pt-10 border-t border-gray-50 text-center">
            <p className="text-gray-500 font-medium mb-4">
              {mode === 'signin' ? "Don't have an account?" : "Already have an account?"}
            </p>
            <button
              onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
              className="text-[#1A365D] font-black text-sm uppercase tracking-widest hover:underline"
            >
              {mode === 'signin' ? 'Sign Up Now' : 'Sign In Instead'}
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={onBack}
        className="mt-8 w-full text-gray-400 font-bold text-sm hover:text-[#1A365D] transition-colors"
      >
        ← Back to Home
      </button>
    </div>
  );
};

export default Auth;
