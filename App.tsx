import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Menu, ShoppingBag, X, LogIn, User as UserIcon, MapPin, Phone, Facebook, Instagram } from 'lucide-react';
import { UserRole } from './types';

// Pages
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import StaffDashboard from './pages/admin/StaffDashboard';
import Cart from './pages/Cart';
import CustomerDashboard from './pages/customer/CustomerDashboard';

const Navbar = () => {
  const { currentUser, cart, logout } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-bakery-50/90 backdrop-blur-md shadow-sm border-b border-bakery-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-gradient-to-br from-bakery-500 to-bakery-600 text-white p-2 rounded-lg shadow-lg">
                <span className="font-heading font-bold text-xl">TB</span>
              </div>
              <span className="font-heading font-bold text-2xl text-bakery-900 tracking-tight">Tawakal<span className="text-bakery-500">Bakery</span></span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium text-sm uppercase tracking-wider transition-colors ${isActive(link.path) ? 'text-bakery-600 font-bold' : 'text-slate-600 hover:text-bakery-500'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
             <Link to="/cart" className="relative p-2 text-slate-600 hover:text-bakery-600 transition-colors">
              <ShoppingBag size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-sm">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
            
            {currentUser ? (
              <div className="flex items-center gap-3">
                <Link 
                  to={currentUser.role === UserRole.ADMIN ? "/admin" : currentUser.role === UserRole.STAFF ? "/staff" : "/profile"}
                  className="flex items-center gap-2 text-sm font-medium text-bakery-800 hover:text-bakery-600"
                >
                  <UserIcon size={18} />
                  {currentUser.name.split(' ')[0]}
                </Link>
                <button 
                  onClick={() => logout()}
                  className="text-sm text-slate-500 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 px-5 py-2 bg-bakery-500 text-white rounded-full font-medium text-sm hover:bg-bakery-600 shadow-md hover:shadow-lg transition-all">
                <LogIn size={16} /> Login
              </Link>
            )}
          </div>

          {/* Mobile button */}
          <div className="md:hidden flex items-center gap-4">
             <Link to="/cart" className="relative p-2 text-slate-600">
              <ShoppingBag size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cart.length}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-700">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-bakery-600 hover:bg-bakery-50 rounded-md"
              >
                {link.name}
              </Link>
            ))}
             {currentUser ? (
               <div className="border-t border-slate-100 mt-4 pt-4">
                  <Link to={currentUser.role === UserRole.ADMIN ? "/admin" : currentUser.role === UserRole.STAFF ? "/staff" : "/profile"} className="block px-3 py-2 text-bakery-800 font-medium">Dashboard</Link>
                  <button onClick={logout} className="block w-full text-left px-3 py-2 text-red-500">Logout</button>
               </div>
             ) : (
               <Link to="/login" onClick={() => setIsOpen(false)} className="block w-full text-center mt-4 bg-bakery-500 text-white py-3 rounded-lg font-bold shadow-md">Login / Register</Link>
             )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="relative z-50 bg-slate-900 text-slate-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-2xl font-heading font-bold text-white mb-4">Tawakal Bakery</h3>
          <p className="text-slate-400 mb-6 max-w-md">
            Serving Garissa with the finest pastries, breads, and cakes. 
            Blending Somali tradition with modern baking excellence since 2010.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-bakery-500 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-bakery-500 hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/menu" className="hover:text-bakery-400 transition-colors">Menu</Link></li>
            <li><Link to="/about" className="hover:text-bakery-400 transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-bakery-400 transition-colors">Contact Us</Link></li>
            <li><Link to="/login" className="hover:text-bakery-400 transition-colors">Staff Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Visit Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 text-bakery-500" size={18} />
              <span>Lilac Center, Kismayo Road,<br/>Garissa CBD, Kenya</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-bakery-500" size={18} />
              <span>+254 700 123 456</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Tawakal Bakery. All rights reserved.
      </div>
    </div>
  </footer>
);

const ProtectedRoute = ({ children, roles }: { children: React.ReactNode, roles?: UserRole[] }) => {
  const { currentUser } = useStore();
  
  if (!currentUser) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(currentUser.role)) return <Navigate to="/" replace />;
  
  return <>{children}</>;
};

const AppContent = () => {
  const location = useLocation();
  // Hide Navbar on Admin, Staff, and Customer (Profile) dashboards
  const isDashboardRoute = location.pathname.startsWith('/admin') || 
                           location.pathname.startsWith('/staff') || 
                           location.pathname === '/profile';

  return (
    <div className="min-h-screen flex flex-col bg-bakery-50/30">
      {!isDashboardRoute && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />

          {/* Protected Routes */}
          <Route path="/admin/*" element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/staff/*" element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.STAFF]}>
              <StaffDashboard />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <CustomerDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <div className="relative z-50">
        <Footer />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </StoreProvider>
  );
}