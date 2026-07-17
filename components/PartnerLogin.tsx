
import React, { useState } from 'react';

interface PartnerLoginProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

const PartnerLogin: React.FC<PartnerLoginProps> = ({ onLoginSuccess, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulating login
    setTimeout(() => {
      onLoginSuccess();
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center animate-in zoom-in-95 duration-500">
      <div className="w-full max-w-md bg-white p-10 rounded-[40px] shadow-2xl shadow-[#1A365D]/5 border border-gray-50">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#1A365D] rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl">
             <span className="text-[#D9F99D] font-black text-3xl">U</span>
          </div>
          <h2 className="text-3xl font-black text-[#1A365D] font-heading tracking-tight">University Login</h2>
          <p className="text-gray-400 mt-2 text-sm font-medium">Access the Global Talent Admissions Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-[#1A365D] uppercase tracking-widest block ml-1">Work Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admissions@oxford.edu"
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1A365D]/10 transition-all font-medium"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-black text-[#1A365D] uppercase tracking-widest block ml-1">Security Key</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1A365D]/10 transition-all font-medium"
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-2xl text-[11px] text-[#1A365D]/60 font-medium leading-relaxed italic">
            Note: For testing purposes, any credentials will work. Click "Login" to access the admissions dashboard.
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#1A365D] text-[#D9F99D] py-4 rounded-2xl font-black text-sm shadow-xl shadow-[#1A365D]/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            {isLoading ? (
               <svg className="animate-spin h-5 w-5 text-[#D9F99D]" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
            ) : (
              <span>ACCESS ADMISSIONS</span>
            )}
          </button>
        </form>

        <button 
          onClick={onBack}
          className="w-full mt-6 text-xs font-bold text-gray-400 hover:text-[#1A365D] transition-colors"
        >
          Return to Student View
        </button>
      </div>
    </div>
  );
};

export default PartnerLogin;
