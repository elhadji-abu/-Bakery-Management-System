import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Truck, Award, Quote, MapPin, Phone, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../assets';

const Home = () => {
  const { products, addToCart } = useStore();
  const featuredProducts = products.slice(0, 4);

  const categories = [
    { name: 'Cakes', count: '12 Items', image: IMAGES.CATEGORY_CAKES },
    { name: 'Bread', count: '8 Items', image: IMAGES.CATEGORY_BREAD },
    { name: 'Snacks', count: '15 Items', image: IMAGES.CATEGORY_SNACKS },
    { name: 'Pastries', count: '10 Items', image: IMAGES.CATEGORY_PASTRIES },
  ];

  const testimonials = [
    {
      name: "Fartun Abdullahi",
      role: "Loyal Customer",
      text: "The Somali Honey Cake is to die for! It brings back so many memories of home. Best bakery in Garissa hands down.",
      image: IMAGES.AVATAR_FARTUN
    },
    {
      name: "Ahmed Nur",
      role: "Local Guide",
      text: "I stop by Lilac Center every morning for their fresh Mandazi. Always hot, always soft, and the staff is incredibly welcoming.",
      image: IMAGES.AVATAR_AHMED
    },
    {
      name: "Sarah Juma",
      role: "Event Planner",
      text: "Ordered 50 cupcakes for a wedding. They were delivered on time, looked beautiful, and tasted amazing. Highly recommend!",
      image: IMAGES.AVATAR_SARAH
    }
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-bakery-50 via-white to-orange-50">
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-bakery-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full border border-bakery-200 shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-bakery-800 font-bold text-xs uppercase tracking-widest">Open Now in Garissa</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-slate-900 leading-[1.1]">
                Fresh. Soft. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-bakery-500 to-bakery-700">Delicious.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
                Experience the authentic taste of Tawakal Bakery. From our famous Somali Honey Cake to daily freshly baked bread, we bring joy to every bite.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/menu" className="px-8 py-4 bg-bakery-500 text-white rounded-full font-bold shadow-lg hover:bg-bakery-600 hover:shadow-bakery-500/40 transition-all transform hover:-translate-y-1 flex items-center gap-2">
                  Order Now <ArrowRight size={20} />
                </Link>
                <Link to="/menu" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-bold hover:bg-slate-50 transition-all">
                  View Menu
                </Link>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://randomuser.me/api/portraits/thumb/${i % 2 ? 'women' : 'men'}/${i+20}.jpg`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex text-amber-400 text-xs">
                    {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <p className="font-bold text-slate-700">1,000+ Happy Customers</p>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block animate-fade-in delay-200">
               <div className="relative z-10">
                  <img 
                    src={IMAGES.HOME_HERO_BREAD} 
                    alt="Delicious Bread" 
                    className="rounded-[2.5rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 border-4 border-white w-full max-w-md mx-auto"
                  />
               </div>
               
               {/* Floating Badge */}
               <div className="absolute -bottom-6 left-10 bg-white p-4 rounded-2xl shadow-xl z-20 max-w-xs flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                 <div className="bg-orange-100 p-3 rounded-full text-orange-500">
                   <Truck size={24} />
                 </div>
                 <div>
                   <p className="font-bold text-slate-800">Fast Delivery</p>
                   <p className="text-xs text-slate-500">Within Garissa CBD</p>
                 </div>
               </div>

               <div className="absolute -top-10 -right-10 z-0">
                 <svg width="200" height="200" viewBox="0 0 200 200" className="text-bakery-200 fill-current opacity-50">
                    <path d="M45,-76C58.3,-69.3,69.3,-58.3,76,-45C82.7,-31.7,85.1,-16.1,83.6,-1.5C82.1,13.1,76.7,26.7,69.3,39.3C61.9,51.9,52.5,63.5,40.9,70.9C29.3,78.3,15.5,81.5,1.2,79.4C-13.1,77.3,-27.8,69.9,-41.1,61.9C-54.4,53.9,-66.3,45.3,-74.2,33.4C-82.1,21.5,-86,6.3,-83.7,-8.3C-81.4,-22.9,-72.9,-36.9,-62.5,-48.2C-52.1,-59.5,-39.8,-68.1,-26.9,-74.5C-14,-80.9,-0.5,-85.1,14.5,-87.1L29.5,-89.1" transform="translate(100 100)" />
                 </svg>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info/Features Strip */}
      <section className="py-10 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Clock className="text-bakery-500" />, title: "Fresh Daily", desc: "Baked every morning" },
              { icon: <Truck className="text-bakery-500" />, title: "Home Delivery", desc: "To your doorstep" },
              { icon: <Award className="text-bakery-500" />, title: "Premium Quality", desc: "Finest ingredients" },
              { icon: <Star className="text-bakery-500" />, title: "Somali Taste", desc: "Authentic recipes" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="p-3 bg-bakery-50 rounded-full">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm md:text-base">{item.title}</h3>
                  <p className="text-slate-500 text-xs md:text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
             <div>
               <span className="text-bakery-600 font-semibold tracking-wider uppercase text-sm">Our Menu</span>
               <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mt-2">Browse by Category</h2>
             </div>
             <Link to="/menu" className="hidden md:flex items-center gap-2 font-bold text-bakery-600 hover:text-bakery-800 transition-colors">
                View Full Menu <ArrowRight size={18} />
             </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <Link to="/menu" key={idx} className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl transition-all">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-xl mb-1 group-hover:translate-x-2 transition-transform">{cat.name}</h3>
                  <p className="text-white/80 text-sm group-hover:translate-x-2 transition-transform delay-75">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/menu" className="inline-flex items-center gap-2 font-bold text-bakery-600">
                View Full Menu <ArrowRight size={18} />
             </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-bakery-900 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${IMAGES.HOME_ABOUT_BG})` }}></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="inline-block px-4 py-1 bg-bakery-700 rounded-full text-bakery-200 text-sm font-bold mb-6">Since 2010</div>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">Baking with Love in the Heart of Garissa</h2>
                    <p className="text-lg text-bakery-100 mb-8 leading-relaxed">
                        Located at Lilac Center along Kismayo Road, Tawakal Bakery blends traditional Somali hospitality with modern baking excellence. 
                        Our team of passionate bakers starts before dawn to ensure every loaf of bread, every mandazi, and every cake is fresh, soft, and full of flavor.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/about" className="px-8 py-4 bg-bakery-500 text-white font-bold rounded-full hover:bg-bakery-600 transition-colors text-center shadow-lg shadow-bakery-500/30">
                            Read Our Story
                        </Link>
                        <div className="flex items-center justify-center sm:justify-start gap-3 px-6 py-4 border border-bakery-700 rounded-full text-bakery-100">
                             <MapPin className="text-bakery-500" />
                             <span>Lilac Center, Garissa</span>
                        </div>
                    </div>
                </div>
                
                <div className="relative hidden lg:block">
                     <div className="absolute inset-0 bg-bakery-500 rounded-3xl rotate-6 transform translate-x-4 translate-y-4 opacity-20"></div>
                     <img 
                       src={IMAGES.HOME_BAKER_PORTRAIT} 
                       alt="Our Baker" 
                       className="relative rounded-3xl shadow-2xl border-4 border-bakery-800/50 rotate-3 hover:rotate-0 transition-transform duration-500" 
                     />
                </div>
            </div>
         </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <span className="text-bakery-600 font-semibold tracking-wider uppercase">Fresh From The Oven</span>
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mt-2">Best Sellers</h2>
             <p className="text-slate-600 max-w-2xl mx-auto mt-4">
               Our most popular treats, loved by customers across Garissa.
             </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1 rounded-full font-bold text-bakery-600 shadow-sm text-sm">
                    KES {product.price}
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-bakery-500 uppercase tracking-wide">{product.category}</span>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 mt-1">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-4">
                     {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-amber-400 fill-current" />)}
                     <span className="text-xs text-slate-400 ml-1">(24)</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full py-3 bg-slate-50 text-slate-900 font-bold rounded-xl hover:bg-bakery-500 hover:text-white transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/menu" className="inline-block px-10 py-4 bg-white border-2 border-slate-900 text-slate-900 font-bold rounded-full hover:bg-slate-900 hover:text-white transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-orange-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900">Community Love</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                <Quote className="absolute top-8 right-8 text-bakery-200" size={40} />
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-bakery-100" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-bakery-600 font-bold uppercase">{t.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 italic leading-relaxed">"{t.text}"</p>
                <div className="flex text-amber-400 mt-6 gap-1">
                  {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-bakery-500 rounded-[2.5rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-bakery-500/30">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to taste the best?</h2>
              <p className="text-bakery-100 text-lg mb-8">Order online now and get fresh, hot pastries delivered to your door in Garissa within 30 minutes.</p>
              <Link to="/menu" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-bakery-600 font-bold rounded-full hover:bg-bakery-50 transition-colors shadow-lg">
                <Plus size={20} /> Place Your Order
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;