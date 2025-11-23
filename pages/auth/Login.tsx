import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserRole } from '../../types';
import { AlertCircle } from 'lucide-react';

const Login = () => {
  const { login, currentUser } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === UserRole.ADMIN) navigate('/admin');
      else if (currentUser.role === UserRole.STAFF) navigate('/staff');
      else navigate('/profile');
    }
  }, [currentUser, navigate]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Trim email to avoid whitespace issues
    const user = login(email.trim(), password);
    
    if (user) {
      if (user.role === UserRole.ADMIN) navigate('/admin');
      else if (user.role === UserRole.STAFF) navigate('/staff');
      else navigate('/profile'); // Redirect customers to Dashboard instead of Home
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bakery-50 px-4">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl max-w-md w-full animate-fade-in">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-500">Login to Tawakal Bakery</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-bakery-500 transition-colors focus:ring-2 focus:ring-bakery-100" 
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-bakery-500 transition-colors focus:ring-2 focus:ring-bakery-100" 
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button type="submit" className="w-full py-3 bg-gradient-to-r from-bakery-500 to-bakery-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-bakery-500/30 transform hover:-translate-y-0.5 transition-all">
            Login
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="text-bakery-600 font-bold hover:underline">Register</Link>
          </p>
        </div>
        
        <div className="mt-8 p-4 bg-slate-50 rounded-xl text-xs text-slate-500 border border-slate-100">
           <p className="font-bold mb-2 uppercase tracking-wide text-slate-400">Demo Credentials</p>
           <div className="space-y-1">
             <div className="flex justify-between"><span>Admin:</span> <span className="font-mono bg-slate-200 px-1 rounded">admin@tawakal.com / admin</span></div>
             <div className="flex justify-between"><span>Staff:</span> <span className="font-mono bg-slate-200 px-1 rounded">baker@tawakal.com / staff</span></div>
             <div className="flex justify-between"><span>Customer:</span> <span className="font-mono bg-slate-200 px-1 rounded">customer@gmail.com / user</span></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;