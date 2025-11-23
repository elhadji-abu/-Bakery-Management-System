import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { User, Order } from '../../types';
import { 
  User as UserIcon, Package, Clock, MapPin, 
  CreditCard, Edit2, Save, LogOut, Star, Gift,
  ChevronRight, ShoppingBag
} from 'lucide-react';

const CustomerDashboard = () => {
  const { currentUser, orders, updateUser, logout } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'settings'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>(currentUser || {});

  if (!currentUser) return null;

  const myOrders = orders.filter(o => o.customerId === currentUser.id);
  const totalSpent = myOrders.reduce((sum, o) => sum + o.total, 0);
  const loyaltyPoints = Math.floor(totalSpent / 100); // 1 point per 100 KES

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ ...currentUser, ...formData } as User);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Hero Header */}
      <div className="bg-bakery-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-bakery-500 rounded-full blur-[100px] opacity-20 transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500 rounded-full blur-[80px] opacity-10 transform -translate-x-1/3 translate-y-1/3"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-bakery-400 to-bakery-600 p-1 shadow-2xl">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl font-bold text-white border-4 border-bakery-900">
                  {currentUser.name.charAt(0)}
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-bakery-900"></div>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-heading font-bold mb-2">Hello, {currentUser.name.split(' ')[0]}!</h1>
              <p className="text-bakery-100 text-lg">Member since {new Date().getFullYear()}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-sm font-medium border border-white/10 flex items-center gap-2">
                  <Star size={14} className="text-amber-400 fill-current" /> {loyaltyPoints} Points
                </span>
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur rounded-full text-sm font-medium border border-white/10 flex items-center gap-2">
                  <Package size={14} className="text-bakery-300" /> {myOrders.length} Orders
                </span>
              </div>
            </div>
            
            <div className="ml-auto mt-6 md:mt-0">
               <button 
                  onClick={logout} 
                  className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
               >
                 <LogOut size={16} /> Sign Out
               </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 p-2 border border-slate-100">
               {[
                 { id: 'overview', label: 'Dashboard', icon: UserIcon },
                 { id: 'orders', label: 'My Orders', icon: ShoppingBag },
                 { id: 'settings', label: 'Profile Settings', icon: Edit2 },
               ].map((item) => (
                 <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${activeTab === item.id ? 'bg-bakery-50 text-bakery-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
                 >
                   <div className="flex items-center gap-3 font-bold">
                     <item.icon size={20} className={activeTab === item.id ? 'text-bakery-500' : 'text-slate-400'} />
                     {item.label}
                   </div>
                   {activeTab === item.id && <ChevronRight size={18} />}
                 </button>
               ))}
            </div>

            {/* Loyalty Card */}
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
               <div className="relative z-10">
                 <div className="flex justify-between items-start mb-8">
                   <h3 className="font-heading font-bold text-lg uppercase tracking-widest">Tawakal Rewards</h3>
                   <Gift size={24} className="animate-bounce" />
                 </div>
                 <div className="mb-2">
                   <p className="text-sm opacity-80 font-medium">Available Points</p>
                   <p className="text-4xl font-heading font-bold">{loyaltyPoints}</p>
                 </div>
                 <div className="w-full bg-white/30 h-1.5 rounded-full mb-2">
                   <div className="bg-white h-full rounded-full" style={{ width: '70%' }}></div>
                 </div>
                 <p className="text-xs opacity-90">30 points to next free pastry!</p>
               </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                        <ShoppingBag size={24} />
                      </div>
                      <div>
                        <p className="text-slate-500 text-sm font-bold uppercase">Total Orders</p>
                        <p className="text-2xl font-bold text-slate-800">{myOrders.length}</p>
                      </div>
                   </div>
                   <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                        <CreditCard size={24} />
                      </div>
                      <div>
                        <p className="text-slate-500 text-sm font-bold uppercase">Total Spent</p>
                        <p className="text-2xl font-bold text-slate-800">KES {totalSpent.toLocaleString()}</p>
                      </div>
                   </div>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-heading font-bold text-xl text-slate-900">Recent Order</h3>
                    {myOrders.length > 0 && <button onClick={() => setActiveTab('orders')} className="text-sm font-bold text-bakery-600">View All</button>}
                  </div>
                  
                  {myOrders.length > 0 ? (
                    <div className="flex flex-col md:flex-row gap-6 items-center">
                       <div className="w-24 h-24 bg-slate-100 rounded-2xl flex items-center justify-center text-bakery-300">
                          <Package size={40} />
                       </div>
                       <div className="flex-1">
                          <div className="flex justify-between items-start">
                             <div>
                                <h4 className="font-bold text-lg text-slate-800">Order #{myOrders[0].id.slice(-6)}</h4>
                                <p className="text-sm text-slate-500">{new Date(myOrders[0].date).toLocaleDateString()}</p>
                             </div>
                             <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                               myOrders[0].status === 'Completed' ? 'bg-green-100 text-green-600' : 
                               myOrders[0].status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'
                             }`}>
                               {myOrders[0].status}
                             </span>
                          </div>
                          <div className="mt-2 text-sm text-slate-600">
                             {myOrders[0].items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                          </div>
                          <div className="mt-3 font-bold text-bakery-600">KES {myOrders[0].total}</div>
                       </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-400">
                      <p>No orders yet. Time to treat yourself!</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-2xl font-heading font-bold text-slate-900">Order History</h2>
                <div className="space-y-4">
                  {myOrders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
                      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4 pb-4 border-b border-slate-50">
                         <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-full ${order.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                               <Package size={20} />
                            </div>
                            <div>
                               <p className="font-bold text-slate-800">Order #{order.id.slice(-6)}</p>
                               <p className="text-xs text-slate-500 flex items-center gap-1">
                                 <Clock size={12} /> {new Date(order.date).toLocaleString()}
                               </p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="font-heading font-bold text-lg text-bakery-600">KES {order.total}</p>
                            <p className="text-xs text-slate-400">{order.items.length} Items</p>
                         </div>
                      </div>
                      <div className="bg-slate-50/50 rounded-xl p-4">
                         <ul className="text-sm space-y-2">
                           {order.items.map((item, i) => (
                             <li key={i} className="flex justify-between text-slate-600">
                               <span>{item.quantity}x <span className="font-medium text-slate-800">{item.name}</span></span>
                               <span>KES {item.price * item.quantity}</span>
                             </li>
                           ))}
                         </ul>
                      </div>
                    </div>
                  ))}
                  {myOrders.length === 0 && (
                    <div className="text-center py-20">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <ShoppingBag size={32} />
                      </div>
                      <p className="text-slate-500">You haven't placed any orders yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="animate-fade-in">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                   <div className="flex justify-between items-center mb-8">
                      <h2 className="text-2xl font-heading font-bold text-slate-900">Personal Details</h2>
                      <button 
                        onClick={() => setIsEditing(!isEditing)}
                        className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-2 ${isEditing ? 'bg-slate-100 text-slate-600' : 'bg-bakery-50 text-bakery-600'}`}
                      >
                        {isEditing ? <React.Fragment>Cancel</React.Fragment> : <React.Fragment><Edit2 size={16} /> Edit</React.Fragment>}
                      </button>
                   </div>

                   <form onSubmit={handleUpdateProfile} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                            <input 
                              disabled={!isEditing}
                              className={`w-full p-3 rounded-xl border outline-none transition-all ${isEditing ? 'bg-white border-bakery-300 focus:ring-2 focus:ring-bakery-200' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                              value={formData.name || ''}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Email Address</label>
                            <input 
                              disabled={!isEditing}
                              className={`w-full p-3 rounded-xl border outline-none transition-all ${isEditing ? 'bg-white border-bakery-300 focus:ring-2 focus:ring-bakery-200' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                              value={formData.email || ''}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Phone Number</label>
                            <input 
                              disabled={!isEditing}
                              className={`w-full p-3 rounded-xl border outline-none transition-all ${isEditing ? 'bg-white border-bakery-300 focus:ring-2 focus:ring-bakery-200' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                              value={formData.phone || ''}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              placeholder="+254..."
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Delivery Location</label>
                            <div className="relative">
                               <MapPin size={18} className="absolute top-3.5 left-3 text-slate-400" />
                               <input 
                                disabled={!isEditing}
                                className={`w-full pl-10 p-3 rounded-xl border outline-none transition-all ${isEditing ? 'bg-white border-bakery-300 focus:ring-2 focus:ring-bakery-200' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                                value={formData.location || ''}
                                onChange={(e) => setFormData({...formData, location: e.target.value})}
                                placeholder="e.g. Garissa CBD"
                              />
                            </div>
                         </div>
                      </div>

                      {isEditing && (
                        <div className="pt-4 border-t border-slate-100 flex justify-end">
                           <button type="submit" className="px-8 py-3 bg-bakery-500 text-white font-bold rounded-xl hover:bg-bakery-600 shadow-lg shadow-bakery-500/30 flex items-center gap-2">
                             <Save size={18} /> Save Changes
                           </button>
                        </div>
                      )}
                   </form>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;