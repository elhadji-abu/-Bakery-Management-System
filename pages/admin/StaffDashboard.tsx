import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Order, InventoryItem } from '../../types';
import { ShoppingCart, ClipboardList, Package, Check, Clock, AlertTriangle, TrendingUp, Search, ChevronRight, LogOut } from 'lucide-react';

const StaffDashboard = () => {
  const { orders, updateOrder, inventory, updateInventory, products, logout } = useStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'inventory' | 'products'>('orders');
  
  // --- Orders Logic ---
  const pendingOrders = orders.filter(o => o.status !== 'Completed' && o.status !== 'Cancelled');
  const handleStatus = (order: Order, status: any) => {
    updateOrder({...order, status});
  };

  // --- Inventory Logic ---
  const handleStockUpdate = (item: InventoryItem, delta: number) => {
    updateInventory({ ...item, quantity: Math.max(0, item.quantity + delta) });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Glassmorphic Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between h-auto md:h-20 py-4 md:py-0 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-bakery-500 to-bakery-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-bakery-500/30">
                S
              </div>
              <div>
                <h1 className="text-xl font-heading font-bold text-slate-900 leading-none">Staff Portal</h1>
                <p className="text-xs text-slate-500 font-medium mt-1">Manage orders & inventory</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 overflow-x-auto">
              <nav className="flex p-1 bg-slate-100/50 rounded-xl">
                {[
                  { id: 'orders', label: 'Active Orders', icon: ShoppingCart, count: pendingOrders.length },
                  { id: 'inventory', label: 'Inventory', icon: ClipboardList, count: null },
                  { id: 'products', label: 'Products', icon: Package, count: null },
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`
                      flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap
                      ${activeTab === tab.id 
                        ? 'bg-white text-bakery-600 shadow-sm ring-1 ring-slate-200' 
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                      }
                    `}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                    {tab.count !== null && (
                      <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? 'bg-bakery-100 text-bakery-700' : 'bg-slate-200 text-slate-600'}`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
              <button 
                onClick={() => logout()}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors" 
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="animate-fade-in space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-b border-slate-200 pb-6">
              <div>
                <h2 className="text-2xl font-heading font-bold text-slate-900">Order Queue</h2>
                <p className="text-slate-500 mt-1">Prioritize orders based on time received.</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600">
                <Clock size={16} className="text-bakery-500" />
                <span>Est. Wait Time: <span className="text-slate-900 font-bold">15 mins</span></span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {pendingOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <Check size={40} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">All Caught Up!</h3>
                  <p className="text-slate-500 max-w-sm text-center">There are no pending orders right now. Good time to check inventory.</p>
                  <button onClick={() => setActiveTab('inventory')} className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors">
                    Check Inventory
                  </button>
                </div>
              ) : (
                pendingOrders.map(order => (
                  <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="p-0 flex flex-col lg:flex-row">
                      {/* Left: Info */}
                      <div className="p-6 lg:p-8 flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold font-mono tracking-wider border border-slate-200">
                            #{order.id.slice(-6)}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                            order.status === 'Processing' 
                              ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            <span className={`w-2 h-2 rounded-full ${order.status === 'Processing' ? 'bg-amber-500 animate-pulse' : 'bg-slate-400'}`}></span>
                            {order.status}
                          </span>
                          <span className="text-xs font-medium text-slate-400 flex items-center gap-1 ml-auto lg:ml-0">
                            <Clock size={14} /> {new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </div>
                        
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Customer</p>
                            <h3 className="font-heading font-bold text-xl md:text-2xl text-slate-900">{order.customerName}</h3>
                          </div>
                          <div className="text-right">
                             <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Total</p>
                             <p className="font-heading font-bold text-xl text-bakery-600">KES {order.total}</p>
                          </div>
                        </div>

                        <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
                          <p className="text-xs font-bold text-slate-400 uppercase mb-3 px-1">Order Items</p>
                          <ul className="space-y-3">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="flex justify-between items-center text-sm p-2 hover:bg-white rounded-lg transition-colors">
                                <span className="font-bold text-slate-700 flex items-center gap-2">
                                  <span className="w-6 h-6 rounded-md bg-bakery-100 text-bakery-700 flex items-center justify-center text-xs">{item.quantity}</span>
                                  {item.name}
                                </span>
                                <span className="font-medium text-slate-400">KES {item.price * item.quantity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="bg-slate-50 p-6 lg:p-8 lg:w-64 border-t lg:border-t-0 lg:border-l border-slate-100 flex flex-col justify-center gap-3">
                        <p className="text-xs font-bold text-slate-400 uppercase text-center mb-1">Actions</p>
                        {order.status === 'Pending' && (
                          <button 
                            onClick={() => handleStatus(order, 'Processing')}
                            className="w-full py-3 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 shadow-md shadow-amber-500/20 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                          >
                            <span>Start Prep</span> <ChevronRight size={16} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleStatus(order, 'Completed')}
                          className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2 transform active:scale-95"
                        >
                           <span>Complete</span> <Check size={18} />
                        </button>
                        <button 
                          onClick={() => handleStatus(order, 'Cancelled')}
                          className="w-full py-3 bg-white border border-slate-200 text-slate-500 font-bold rounded-xl hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all mt-auto"
                        >
                          Cancel Order
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* INVENTORY TAB */}
        {activeTab === 'inventory' && (
          <div className="animate-fade-in">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-heading font-bold text-slate-900">Pantry & Stock</h2>
                <p className="text-slate-500 mt-1">Live inventory levels. Update as you use ingredients.</p>
              </div>
              <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2">
                <Search className="text-slate-400 ml-2" size={20} />
                <input type="text" placeholder="Search item..." className="outline-none text-sm text-slate-700 placeholder-slate-400 w-40 md:w-60" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {inventory.map(item => {
                const percentage = Math.min(100, (item.quantity / (item.threshold * 4)) * 100);
                const isLow = item.quantity <= item.threshold;
                
                return (
                  <div key={item.id} className={`bg-white p-6 rounded-3xl shadow-sm border transition-all duration-300 group ${isLow ? 'border-red-200 ring-4 ring-red-50' : 'border-slate-100 hover:border-bakery-200 hover:shadow-lg'}`}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isLow ? 'bg-red-100 text-red-500' : 'bg-bakery-50 text-bakery-500'}`}>
                           {isLow ? <AlertTriangle size={20} /> : <Package size={20} />}
                         </div>
                         <div>
                            <h4 className="font-bold text-lg text-slate-900 leading-tight">{item.name}</h4>
                            <p className="text-xs text-slate-400 font-bold uppercase mt-0.5">Unit: {item.unit}</p>
                         </div>
                      </div>
                      <div className={`px-2 py-1 rounded-lg text-xs font-bold ${isLow ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                        {isLow ? 'Low Stock' : 'Good'}
                      </div>
                    </div>

                    {/* Quantity Control */}
                    <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-2 mb-6">
                      <button 
                        onClick={() => handleStockUpdate(item, -1)}
                        className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center hover:bg-slate-100 text-slate-600 hover:text-red-500 font-bold text-xl transition-colors shadow-sm active:scale-95"
                      >
                        -
                      </button>
                      <div className="text-center">
                         <span className={`text-3xl font-heading font-bold block leading-none ${isLow ? 'text-red-500' : 'text-slate-800'}`}>
                           {item.quantity}
                         </span>
                         <span className="text-[10px] text-slate-400 font-bold uppercase">Current Qty</span>
                      </div>
                      <button 
                        onClick={() => handleStockUpdate(item, 1)}
                        className="w-12 h-12 bg-bakery-500 text-white rounded-xl flex items-center justify-center hover:bg-bakery-600 font-bold text-xl shadow-lg shadow-bakery-500/30 transition-all active:scale-95"
                      >
                        +
                      </button>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-400">
                        <span>0</span>
                        <span>Min: {item.threshold}</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-red-500' : 'bg-green-500'}`} 
                          style={{ width: `${Math.max(5, percentage)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="animate-fade-in">
            <div className="mb-8">
              <h2 className="text-2xl font-heading font-bold text-slate-900">Product Reference</h2>
              <p className="text-slate-500 mt-1">View details and pricing for all menu items.</p>
            </div>
            
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="grid grid-cols-1 divide-y divide-slate-100">
                {products.map(p => (
                  <div key={p.id} className="p-4 md:p-6 flex flex-col sm:flex-row items-center gap-6 hover:bg-slate-50 transition-colors group">
                    <div className="relative w-full sm:w-20 h-20 flex-shrink-0">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover rounded-2xl shadow-sm group-hover:scale-105 transition-transform duration-300" 
                      />
                      {!p.available && (
                         <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center rounded-2xl">
                           <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">Sold Out</span>
                         </div>
                      )}
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="font-heading font-bold text-lg text-slate-900 group-hover:text-bakery-600 transition-colors">{p.name}</h4>
                      <p className="text-sm text-slate-500">{p.description}</p>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-2">
                        <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md uppercase tracking-wide">{p.category}</span>
                        <span className={`text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 ${p.available ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                           <span className={`w-1.5 h-1.5 rounded-full ${p.available ? 'bg-green-500' : 'bg-red-500'}`}></span>
                           {p.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right flex-shrink-0">
                      <p className="font-heading font-bold text-xl text-slate-800">KES {p.price}</p>
                      <p className="text-xs text-slate-400 font-medium">Standard Price</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default StaffDashboard;