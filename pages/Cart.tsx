import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, Minus, Plus, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Order } from '../types';

const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart, cartTotal, clearCart, addOrder, currentUser } = useStore();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleCheckout = () => {
    if (!currentUser) {
      navigate('/login?redirect=/cart');
      return;
    }
    setIsCheckingOut(true);
    // Simulate API processing
    setTimeout(() => {
      const newOrder: Order = {
        id: Date.now().toString(),
        customerId: currentUser.id,
        customerName: currentUser.name,
        items: [...cart],
        total: cartTotal,
        status: 'Pending',
        date: new Date().toISOString(),
        paymentStatus: 'Unpaid',
        type: 'Collection'
      };
      addOrder(newOrder);
      clearCart();
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
    }, 1500);
  };

  if (checkoutSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Order Placed!</h2>
          <p className="text-slate-600 mb-8">Thank you for ordering from Tawakal Bakery. We are preparing your items.</p>
          <Link to="/menu" className="block w-full py-3 bg-bakery-500 text-white rounded-xl font-bold hover:bg-bakery-600 transition-colors">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/menu" className="p-2 hover:bg-white rounded-full transition-colors"><ArrowLeft /></Link>
          <h1 className="text-3xl font-heading font-bold text-slate-900">Your Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm">
            <p className="text-xl text-slate-500 mb-6">Your cart is empty.</p>
            <Link to="/menu" className="px-8 py-3 bg-bakery-500 text-white rounded-full font-bold hover:bg-bakery-600">Browse Menu</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl bg-slate-100" />
                  <div className="flex-grow">
                    <h3 className="font-bold text-slate-800">{item.name}</h3>
                    <p className="text-bakery-600 font-medium">KES {item.price}</p>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                    <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-bakery-600"><Minus size={16} /></button>
                    <span className="font-bold w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-bakery-600"><Plus size={16} /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-3xl shadow-sm sticky top-24">
                <h3 className="font-bold text-xl mb-6">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>KES {cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Tax (Estimated)</span>
                    <span>KES {(cartTotal * 0.16).toFixed(0)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between font-bold text-lg text-slate-900">
                    <span>Total</span>
                    <span>KES {(cartTotal * 1.16).toFixed(0)}</span>
                  </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-gradient-to-r from-bakery-500 to-bakery-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-70"
                >
                  {isCheckingOut ? 'Processing...' : 'Checkout Now'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;