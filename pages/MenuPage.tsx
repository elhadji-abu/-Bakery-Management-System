import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { 
  Search, Filter, Plus, SlidersHorizontal, X, 
  ChevronDown, Star, Heart, ShoppingCart, Zap 
} from 'lucide-react';
import { IMAGES } from '../assets';

const MenuPage = () => {
  const { products, addToCart } = useStore();
  
  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('recommended');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);

  const categories = ['All', 'Cakes', 'Bread', 'Pastries', 'Snacks', 'Beverages'];
  
  // Mock Dietary Filters (Visual only for now)
  const dietaryOptions = ['Vegetarian', 'Eggless', 'Sugar Free', 'Gluten Free'];
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

  const toggleDietary = (option: string) => {
    if (selectedDietary.includes(option)) {
      setSelectedDietary(selectedDietary.filter(d => d !== option));
    } else {
      setSelectedDietary([...selectedDietary, option]);
    }
  };

  // Filtering and Sorting Logic
  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = category === 'All' || product.category === category;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    // 'recommended' uses default order

    return result;
  }, [products, searchTerm, category, priceRange, sortBy]);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    // Optional: Add toast notification logic here
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-bakery-900 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${IMAGES.MENU_HEADER_BG})` }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Delicious Menu</h1>
          <p className="text-bakery-100 text-lg max-w-2xl mx-auto">
            Explore our wide range of freshly baked goods, from traditional Somali sweets to classic pastries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex justify-between items-center mb-6">
          <button 
            onClick={() => setShowMobileFilters(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg font-medium text-slate-700 shadow-sm"
          >
            <SlidersHorizontal size={18} /> Filters
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">{filteredProducts.length} items</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className={`
            fixed inset-0 z-50 bg-white p-6 lg:static lg:z-0 lg:bg-transparent lg:p-0 lg:block lg:w-64
            transition-transform duration-300 overflow-y-auto
            ${showMobileFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}>
            <div className="flex justify-between items-center lg:hidden mb-6">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)}><X /></button>
            </div>

            {/* Search */}
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search menu..." 
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-bakery-400 outline-none text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 mb-3">Categories</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${category === cat ? 'border-bakery-500' : 'border-slate-300'}`}>
                      {category === cat && <div className="w-2.5 h-2.5 bg-bakery-500 rounded-full" />}
                    </div>
                    <input 
                      type="radio" 
                      name="category" 
                      className="hidden" 
                      checked={category === cat}
                      onChange={() => setCategory(cat)}
                    />
                    <span className={`text-sm font-medium transition-colors ${category === cat ? 'text-bakery-600' : 'text-slate-600 group-hover:text-slate-900'}`}>
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 mb-3">Price Range</h3>
              <div className="px-2">
                <input 
                  type="range" 
                  min="0" 
                  max="2000" 
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-bakery-500"
                />
                <div className="flex justify-between mt-2 text-sm text-slate-600 font-medium">
                  <span>KES 0</span>
                  <span>KES {priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Dietary Preferences */}
            <div className="mb-8">
              <h3 className="font-bold text-slate-900 mb-3">Dietary Preferences</h3>
              <div className="space-y-2">
                {dietaryOptions.map(option => (
                  <label key={option} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-slate-300 text-bakery-500 focus:ring-bakery-400"
                      checked={selectedDietary.includes(option)}
                      onChange={() => toggleDietary(option)}
                    />
                    <span className="text-sm text-slate-600">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Banner in Sidebar */}
            <div className="bg-bakery-100 p-4 rounded-xl border border-bakery-200">
              <h4 className="font-bold text-bakery-800 mb-1">Need Help?</h4>
              <p className="text-xs text-bakery-600 mb-3">Call us for bulk orders or custom cakes.</p>
              <button className="w-full py-2 bg-white text-bakery-600 text-xs font-bold rounded-lg border border-bakery-200 hover:bg-bakery-50">
                Contact Us
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            
            {/* Promo Banner */}
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 md:p-8 text-white mb-8 flex items-center justify-between relative overflow-hidden shadow-lg">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur rounded-full text-xs font-bold uppercase tracking-wider mb-2">Special Offer</span>
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-1">Buy 1 Get 1 Free</h3>
                <p className="text-white/90 text-sm md:text-base">On all doughnuts every day after 4 PM!</p>
              </div>
              <div className="relative z-10 hidden sm:block">
                <button className="px-6 py-3 bg-white text-orange-500 font-bold rounded-full shadow-md hover:bg-orange-50 transition-colors">
                  Order Now
                </button>
              </div>
              <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-10 translate-y-10">
                <Zap size={150} fill="currentColor" />
              </div>
            </div>

            {/* Toolbar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
              <p className="text-slate-500 text-sm font-medium">
                Showing <span className="text-slate-900 font-bold">{filteredProducts.length}</span> results
              </p>
              
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-500 hidden sm:inline">Sort by:</span>
                <div className="relative">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-bakery-400 cursor-pointer hover:bg-slate-100"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, idx) => (
                  <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group relative flex flex-col">
                    {/* Badges */}
                    <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                      {!product.available && (
                        <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-sm">Out of Stock</span>
                      )}
                      {product.available && idx % 3 === 0 && (
                         <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full shadow-sm">Bestseller</span>
                      )}
                      {product.available && idx % 5 === 0 && (
                         <span className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full shadow-sm">New</span>
                      )}
                    </div>

                    {/* Wishlist Button */}
                    <button className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-slate-400 hover:text-red-500 hover:bg-white transition-colors shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-[-10px] group-hover:translate-y-0 duration-300">
                      <Heart size={18} />
                    </button>

                    {/* Image */}
                    <div className="h-48 overflow-hidden rounded-t-2xl bg-slate-100 relative">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${!product.available ? 'grayscale opacity-60' : ''}`} 
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-bakery-600 bg-bakery-50 px-2 py-1 rounded-md">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star size={12} fill="currentColor" />
                          <span className="text-xs text-slate-400 font-bold">4.8</span>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-bakery-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow">
                        {product.description}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                        <span className="text-lg font-bold text-slate-900">KES {product.price}</span>
                        <button 
                          onClick={() => handleAddToCart(product)}
                          disabled={!product.available}
                          className={`
                            w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md
                            ${!product.available 
                              ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                              : 'bg-bakery-500 text-white hover:bg-bakery-600 hover:scale-110 active:scale-95'
                            }
                          `}
                        >
                          <Plus size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-300">
                    <Search size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">No items found</h3>
                  <p className="text-slate-500 mt-2 max-w-xs mx-auto">
                    Try adjusting your filters or search term to find what you're looking for.
                  </p>
                  <button 
                    onClick={() => {setCategory('All'); setSearchTerm(''); setPriceRange([0, 5000])}}
                    className="mt-6 px-6 py-2 bg-slate-800 text-white rounded-lg font-bold hover:bg-slate-900 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
            
            {/* Pagination UI (Mock) */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 flex justify-center gap-2">
                <button className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors disabled:opacity-50" disabled>
                  &lt;
                </button>
                <button className="w-10 h-10 rounded-lg bg-bakery-500 text-white font-bold shadow-md">1</button>
                <button className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 font-bold hover:bg-bakery-50 hover:text-bakery-600 transition-colors">2</button>
                <button className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 font-bold hover:bg-bakery-50 hover:text-bakery-600 transition-colors">3</button>
                <button className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-600 transition-colors">
                  &gt;
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;