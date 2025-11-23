import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, 
  ClipboardList, Settings, Plus, Edit2, Trash2, Search,
  TrendingUp, AlertCircle, DollarSign, Calendar, LogOut,
  X, Save
} from 'lucide-react';
import { Product, User, Order, InventoryItem, UserRole } from '../../types';

// --- Sub Components for Admin Modules ---

const StatsCard = ({ title, value, icon: Icon, color, bg }: { title: string, value: string | number, icon: any, color: string, bg: string }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-4 rounded-2xl ${bg} ${color} group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={24} />
      </div>
      <div className="flex items-center gap-1 text-green-500 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
        <TrendingUp size={12} /> +2.5%
      </div>
    </div>
    <div>
      <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-3xl font-heading font-bold text-slate-800">{value}</h3>
    </div>
  </div>
);

const ProductManager = () => {
  const { products, addProduct, deleteProduct, updateProduct } = useStore();
  const [isEditing, setIsEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updateProduct({ ...isEditing, ...formData } as Product);
    } else {
      addProduct({ 
        id: Date.now().toString(), 
        available: true, 
        ...formData 
      } as Product);
    }
    setShowForm(false);
    setIsEditing(null);
    setFormData({});
  };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
           <h2 className="text-2xl font-heading font-bold text-slate-900">Products</h2>
           <p className="text-slate-500">Manage your bakery menu items</p>
        </div>
        <button 
          onClick={() => { setIsEditing(null); setFormData({}); setShowForm(true); }} 
          className="bg-bakery-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-bakery-500/30 hover:bg-bakery-600 hover:-translate-y-0.5 transition-all flex items-center gap-2"
        >
          <Plus size={20} /> Add Product
        </button>
      </div>
      
      {showForm && (
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 mb-8 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bakery-400 to-bakery-600"></div>
          <h3 className="font-heading font-bold text-xl mb-6 text-slate-800">{isEditing ? 'Edit Product' : 'New Product'}</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Product Name</label>
              <input required className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:bg-white focus:ring-2 focus:ring-bakery-200 outline-none transition-all" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Honey Cake" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
              <select className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:bg-white focus:ring-2 focus:ring-bakery-200 outline-none transition-all" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value as any})}>
                <option value="">Select Category</option>
                <option value="Cakes">Cakes</option>
                <option value="Bread">Bread</option>
                <option value="Pastries">Pastries</option>
                <option value="Snacks">Snacks</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Price (KES)</label>
              <input required type="number" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:bg-white focus:ring-2 focus:ring-bakery-200 outline-none transition-all" value={formData.price || ''} onChange={e => setFormData({...formData, price: Number(e.target.value)})} placeholder="0.00" />
            </div>
            <div className="space-y-1">
               <label className="text-xs font-bold text-slate-500 uppercase">Image URL</label>
               <input required className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:bg-white focus:ring-2 focus:ring-bakery-200 outline-none transition-all" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} placeholder="https://..." />
            </div>
            <div className="md:col-span-2 space-y-1">
               <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
               <textarea required rows={3} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:bg-white focus:ring-2 focus:ring-bakery-200 outline-none transition-all" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Describe the tasty item..." />
            </div>
            <div className="md:col-span-2 flex gap-3 mt-2">
              <button type="submit" className="px-8 py-3 bg-bakery-500 text-white font-bold rounded-xl hover:bg-bakery-600 shadow-md transition-all">Save Product</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-8 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                       <img src={p.image} alt="" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-800">{p.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 uppercase tracking-wide">{p.category}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-bakery-600">KES {p.price}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => { setIsEditing(p); setFormData(p); setShowForm(true); }} className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors" title="Edit Product"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors" title="Delete Product"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const OrderManager = () => {
  const { orders, updateOrder, deleteOrder } = useStore();

  const handleDelete = async (id: string) => {
    await deleteOrder(id);
  };

  const handleStatusChange = (order: Order, status: any) => {
    updateOrder({ ...order, status });
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-2xl font-heading font-bold text-slate-900">Orders</h2>
        <p className="text-slate-500">Track and manage customer orders</p>
      </div>
      
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Items</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map(o => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">#{o.id.slice(-6)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800">{o.customerName}</div>
                    <div className="text-xs text-slate-400">{new Date(o.date).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">
                    {o.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                  </td>
                  <td className="px-6 py-4 font-bold text-bakery-600">KES {o.total}</td>
                  <td className="px-6 py-4">
                    <div className="relative">
                       <select 
                        value={o.status} 
                        onChange={(e) => handleStatusChange(o, e.target.value)}
                        className={`appearance-none pl-3 pr-8 py-1.5 rounded-full text-xs font-bold border-none outline-none cursor-pointer transition-colors ${
                          o.status === 'Completed' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                          o.status === 'Pending' ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' :
                          o.status === 'Processing' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                          'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <button onClick={() => handleDelete(o.id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors" title="Delete Order"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const InventoryManager = () => {
  const { inventory, addInventory, deleteInventory, updateInventory } = useStore();
  const [formData, setFormData] = useState<Partial<InventoryItem>>({});
  const [isEditing, setIsEditing] = useState<InventoryItem | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!formData.name) return;

    if (isEditing) {
      updateInventory({ ...isEditing, ...formData } as InventoryItem);
      setIsEditing(null);
    } else {
      addInventory({ 
        id: Date.now().toString(), 
        quantity: formData.quantity || 0, 
        threshold: formData.threshold || 5, 
        unit: formData.unit || 'units', 
        name: formData.name 
      } as InventoryItem);
    }
    setFormData({});
  };

  const startEdit = (item: InventoryItem) => {
    setIsEditing(item);
    setFormData(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setIsEditing(null);
    setFormData({});
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-4">
        <div>
           <h2 className="text-2xl font-heading font-bold text-slate-900">Inventory</h2>
           <p className="text-slate-500">Monitor stock levels & ingredients</p>
        </div>
        
        {/* Unified Add/Edit Form */}
        <form onSubmit={handleSubmit} className="bg-white p-2 rounded-xl shadow-sm border border-slate-200 w-full xl:w-auto flex flex-col md:flex-row gap-2">
          <input 
            placeholder="Item Name" 
            className="bg-transparent border border-slate-100 rounded-lg px-3 py-2 text-sm flex-grow md:w-48 outline-none focus:border-bakery-400 focus:bg-slate-50" 
            value={formData.name || ''} 
            onChange={e => setFormData({...formData, name: e.target.value})} 
            required
          />
          <div className="flex gap-2">
             <input 
              placeholder="Qty" 
              type="number" 
              className="bg-transparent border border-slate-100 rounded-lg px-2 py-2 w-20 text-sm outline-none focus:border-bakery-400 focus:bg-slate-50" 
              value={formData.quantity || ''} 
              onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} 
            />
             <input 
              placeholder="Unit (kg/L)" 
              className="bg-transparent border border-slate-100 rounded-lg px-2 py-2 w-24 text-sm outline-none focus:border-bakery-400 focus:bg-slate-50" 
              value={formData.unit || ''} 
              onChange={e => setFormData({...formData, unit: e.target.value})} 
            />
             <input 
              placeholder="Min Level" 
              type="number"
              className="bg-transparent border border-slate-100 rounded-lg px-2 py-2 w-24 text-sm outline-none focus:border-bakery-400 focus:bg-slate-50" 
              value={formData.threshold || ''} 
              onChange={e => setFormData({...formData, threshold: Number(e.target.value)})} 
            />
          </div>
           <div className="flex gap-1">
             <button type="submit" className={`p-2 rounded-lg text-white transition-colors flex items-center gap-2 px-4 font-bold ${isEditing ? 'bg-blue-500 hover:bg-blue-600' : 'bg-bakery-500 hover:bg-bakery-600'}`}>
               {isEditing ? <Save size={18} /> : <Plus size={18} />}
               <span className="md:hidden lg:inline">{isEditing ? 'Update' : 'Add'}</span>
             </button>
             {isEditing && (
               <button type="button" onClick={cancelEdit} className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors">
                 <X size={18} />
               </button>
             )}
           </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {inventory.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group relative overflow-hidden">
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${item.quantity <= item.threshold ? 'bg-red-500' : 'bg-green-500'}`}></div>
            
            <div className="flex justify-between items-start mb-4">
              <div>
                 <h4 className="font-bold text-lg text-slate-800">{item.name}</h4>
                 <p className="text-xs text-slate-400 font-bold uppercase">Unit: {item.unit}</p>
                 <p className="text-xs text-slate-300">Min: {item.threshold}</p>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => startEdit(item)} className="p-1.5 text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors" title="Edit Item">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => deleteInventory(item.id)} className="p-1.5 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition-colors" title="Delete Item">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="flex items-end justify-between">
              <div>
                 <span className={`text-3xl font-heading font-bold ${item.quantity <= item.threshold ? 'text-red-500' : 'text-slate-800'}`}>
                   {item.quantity}
                 </span>
                 <span className="text-sm text-slate-400 ml-1">{item.unit}</span>
              </div>
              
              <div className="flex gap-1 bg-slate-50 p-1 rounded-lg">
                <button onClick={() => updateInventory({...item, quantity: item.quantity - 1})} className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm text-slate-600 hover:text-bakery-600 hover:scale-105 transition-all font-bold">-</button>
                <button onClick={() => updateInventory({...item, quantity: item.quantity + 1})} className="w-8 h-8 flex items-center justify-center bg-bakery-500 rounded-md shadow-sm text-white hover:bg-bakery-600 hover:scale-105 transition-all font-bold">+</button>
              </div>
            </div>

            {item.quantity <= item.threshold && (
               <div className="mt-4 flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 px-3 py-2 rounded-lg">
                  <AlertCircle size={14} /> Low Stock Alert
               </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const StaffManager = () => {
  const { users, addUser, updateUser, deleteUser } = useStore();
  const staff = users.filter(u => u.role !== UserRole.CUSTOMER);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [isEditing, setIsEditing] = useState<User | null>(null);

  const handleSubmit = () => {
    if(!formData.name || !formData.email) return;
    
    if (isEditing) {
      updateUser({ ...isEditing, ...formData } as User);
      setIsEditing(null);
    } else {
      addUser({ 
        id: Date.now().toString(), 
        role: UserRole.STAFF,
        password: 'password123', 
        ...formData 
      } as User);
    }
    setFormData({});
  };

  const startEdit = (user: User) => {
    setIsEditing(user);
    setFormData(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setIsEditing(null);
    setFormData({});
  };

  return (
     <div className="animate-fade-in">
        <div className="mb-8">
          <h2 className="text-2xl font-heading font-bold text-slate-900">Staff Management</h2>
          <p className="text-slate-500">Manage access and roles for your team</p>
        </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Staff Card */}
          <div className="lg:col-span-1">
             <div className={`p-8 rounded-3xl text-white relative overflow-hidden shadow-xl transition-all ${isEditing ? 'bg-blue-600' : 'bg-bakery-900'}`}>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="font-bold text-xl">{isEditing ? 'Edit Staff' : 'Add New Staff'}</h4>
                    {isEditing && <button onClick={cancelEdit} className="p-1 hover:bg-white/10 rounded-full"><X size={20} /></button>}
                  </div>
                  <div className="space-y-4">
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-bakery-200 uppercase">Full Name</label>
                        <input className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:bg-white/20 outline-none text-white placeholder-white/30" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Staff Name" />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-bakery-200 uppercase">Email Address</label>
                        <input className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:bg-white/20 outline-none text-white placeholder-white/30" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="staff@tawakal.com" />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-bakery-200 uppercase">Role</label>
                        <select className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:bg-white/20 outline-none text-white" value={formData.role || ''} onChange={e => setFormData({...formData, role: e.target.value as any})}>
                           <option value="" className="text-slate-800">Select Role</option>
                           <option value="ADMIN" className="text-slate-800">Admin</option>
                           <option value="STAFF" className="text-slate-800">Staff</option>
                        </select>
                     </div>
                     <button onClick={handleSubmit} className="w-full py-3 bg-white text-bakery-900 font-bold rounded-xl hover:bg-bakery-100 transition-colors mt-4 shadow-lg flex items-center justify-center gap-2">
                        {isEditing ? <Save size={18} /> : <Plus size={18} />}
                        {isEditing ? 'Update Profile' : 'Create Account'}
                     </button>
                  </div>
                </div>
             </div>
          </div>

          {/* Staff List */}
          <div className="lg:col-span-2 space-y-4">
            {staff.map(s => (
              <div key={s.id} className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center group hover:shadow-md transition-all ${isEditing?.id === s.id ? 'ring-2 ring-blue-500' : ''}`}>
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold text-lg">
                       {s.name.charAt(0)}
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-900">{s.name}</h4>
                       <p className="text-sm text-slate-500">{s.email}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${s.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                       {s.role}
                    </span>
                    <div className="flex gap-2">
                       <button onClick={() => startEdit(s)} className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors" title="Edit Staff">
                          <Edit2 size={18} />
                       </button>
                       <button onClick={() => deleteUser(s.id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors" title="Delete Staff">
                          <Trash2 size={18} />
                       </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
       </div>
     </div>
  );
};

// --- Main Admin Layout ---

const AdminDashboard = () => {
  const { orders, products, users, logout } = useStore();
  const [activeTab, setActiveTab] = useState('overview');
  
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'inventory', label: 'Inventory', icon: ClipboardList },
    { id: 'staff', label: 'Team', icon: Users },
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'orders': return <OrderManager />;
      case 'products': return <ProductManager />;
      case 'inventory': return <InventoryManager />;
      case 'staff': return <StaffManager />;
      default: return (
        <div className="animate-fade-in">
           <div className="flex justify-between items-center mb-10">
             <div>
               <h2 className="text-3xl font-heading font-bold text-slate-900">Dashboard Overview</h2>
               <p className="text-slate-500 mt-1">Welcome back, here's what's happening today.</p>
             </div>
             <div className="hidden md:flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm border border-slate-100">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-600"><Calendar size={20} /></div>
                <span className="text-sm font-bold text-slate-700 pr-2">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric'})}</span>
             </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <StatsCard title="Total Revenue" value={`KES ${totalRevenue.toLocaleString()}`} icon={DollarSign} bg="bg-green-100" color="text-green-600" />
              <StatsCard title="Active Orders" value={orders.filter(o => o.status === 'Pending').length} icon={ShoppingCart} bg="bg-orange-100" color="text-orange-600" />
              <StatsCard title="Products" value={products.length} icon={Package} bg="bg-blue-100" color="text-blue-600" />
              <StatsCard title="Customers" value={users.filter(u => u.role === UserRole.CUSTOMER).length} icon={Users} bg="bg-purple-100" color="text-purple-600" />
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="font-heading font-bold text-xl text-slate-900">Recent Activity</h3>
                 <button className="text-sm font-bold text-bakery-600 hover:text-bakery-700">View All</button>
               </div>
               <div className="space-y-6">
                 {orders.slice(0, 5).map(order => (
                   <div key={order.id} className="flex items-center justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0 hover:bg-slate-50 p-2 rounded-xl transition-colors -mx-2">
                     <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-bakery-50 flex items-center justify-center text-bakery-500">
                         <ShoppingCart size={20} />
                       </div>
                       <div>
                         <p className="font-bold text-slate-800">New order from {order.customerName}</p>
                         <p className="text-sm text-slate-400">{new Date(order.date).toLocaleDateString()} • {new Date(order.date).toLocaleTimeString()}</p>
                       </div>
                     </div>
                     <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">KES {order.total}</span>
                   </div>
                 ))}
               </div>
             </div>
             
             <div className="bg-gradient-to-b from-bakery-500 to-bakery-700 p-8 rounded-3xl text-white relative overflow-hidden shadow-xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
               <div className="relative z-10">
                 <h3 className="font-heading font-bold text-xl mb-2">Quick Actions</h3>
                 <p className="text-bakery-100 text-sm mb-8">Shortcuts to manage your store efficiently.</p>
                 
                 <div className="space-y-3">
                   <button onClick={() => setActiveTab('products')} className="w-full py-4 bg-white/20 backdrop-blur rounded-xl font-bold flex items-center justify-between px-6 hover:bg-white/30 transition-colors">
                      <span>Add Product</span> <Plus size={18} />
                   </button>
                   <button onClick={() => setActiveTab('staff')} className="w-full py-4 bg-white/20 backdrop-blur rounded-xl font-bold flex items-center justify-between px-6 hover:bg-white/30 transition-colors">
                      <span>Add Staff</span> <Users size={18} />
                   </button>
                   <button onClick={() => setActiveTab('inventory')} className="w-full py-4 bg-white/20 backdrop-blur rounded-xl font-bold flex items-center justify-between px-6 hover:bg-white/30 transition-colors">
                      <span>Check Stock</span> <ClipboardList size={18} />
                   </button>
                 </div>
               </div>
             </div>
           </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col justify-between flex-shrink-0 min-h-screen">
        <div>
          <div className="p-8 pb-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-bakery-500 to-bakery-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-bakery-500/30">
                TB
              </div>
              <div>
                <h1 className="font-heading font-bold text-xl text-slate-900 leading-none">Tawakal</h1>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Admin Panel</span>
              </div>
            </div>
          </div>
          
          <nav className="px-4 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold transition-all duration-300 relative overflow-hidden group ${
                  activeTab === tab.id 
                  ? 'text-bakery-600 bg-bakery-50' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-bakery-500 transition-transform duration-300 rounded-r-full ${activeTab === tab.id ? 'scale-y-100' : 'scale-y-0'}`}></div>
                <tab.icon size={22} className={`transition-transform duration-300 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
           <div className="bg-slate-900 rounded-2xl p-4 flex items-center gap-4 text-white shadow-xl shadow-slate-900/20">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold">A</div>
              <div className="flex-1 overflow-hidden">
                 <p className="text-sm font-bold truncate">Admin User</p>
                 <p className="text-xs text-slate-400 truncate">admin@tawakal.com</p>
              </div>
              <button onClick={() => logout()} className="text-slate-400 hover:text-red-400 transition-colors" title="Logout">
                <LogOut size={18} />
              </button>
           </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-x-hidden w-full">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;