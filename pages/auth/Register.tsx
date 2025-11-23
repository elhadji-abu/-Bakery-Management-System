import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserRole } from '../../types';

const Register = () => {
  const { register } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({
      id: Date.now().toString(),
      name,
      email: email.trim(), // Trim whitespace
      password,
      role: UserRole.CUSTOMER,
    });
    navigate('/profile'); // Redirect to dashboard
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bakery-50 px-4">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-slate-900">Join Tawakal</h1>
          <p className="text-slate-500">Create an account to order online</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-bakery-500" 
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-bakery-500" 
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-bakery-500" 
              placeholder="••••••••"
              required
            />
          </div>
          
          <button type="submit" className="w-full py-3 bg-bakery-500 text-white font-bold rounded-xl hover:bg-bakery-600 transition-colors shadow-lg shadow-bakery-500/30">
            Create Account
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Already have an account? <Link to="/login" className="text-bakery-600 font-bold hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;