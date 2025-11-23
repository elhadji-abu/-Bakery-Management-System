import React from 'react';
import { IMAGES } from '../assets';
import { Heart, Users, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Parallax Hero */}
      <div className="relative h-[50vh] overflow-hidden flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed" 
          style={{ backgroundImage: `url(${IMAGES.ABOUT_HEADER_BG})` }}
        ></div>
        <div className="absolute inset-0 bg-bakery-900/40 backdrop-blur-[2px]"></div>
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur border border-white/30 text-white text-xs font-bold uppercase tracking-widest mb-4">
            Since 2010
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4 drop-shadow-lg">
            Our Story
          </h1>
          <p className="text-xl text-bakery-50 max-w-2xl mx-auto font-light">
            Where tradition meets sweetness in the heart of Garissa.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Story Content */}
        <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
          <div className="md:w-1/2">
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6 leading-tight">
               Baking with <span className="text-bakery-500">Love</span> & <span className="text-bakery-500">Tradition</span>
             </h2>
             <div className="w-20 h-1.5 bg-bakery-500 rounded-full mb-8"></div>
             <div className="prose prose-lg text-slate-600 leading-relaxed">
                <p className="mb-6">
                  Welcome to Tawakal Bakery, the heart of Garissa's baking culture. Located at Lilac Center along Kismayo Road, we are more than just a bakery; we are a family tradition rooted in hospitality.
                </p>
                <p className="mb-6">
                  Founded in 2010, Tawakal Bakery was born out of a desire to bring authentic, high-quality baked goods to our community. 
                  Our recipes are a blend of traditional Somali flavors—think cardamom, cloves, and rich coconut milk—mixed with modern pastry techniques.
                </p>
                <p>
                  "Tawakal" means "Reliance on God" in Arabic. It reflects our faith, our commitment to honest business, and our trust that good food brings people together.
                </p>
             </div>
          </div>
          <div className="md:w-1/2 relative">
             <div className="absolute inset-0 bg-bakery-200 rounded-[2.5rem] rotate-3 transform translate-x-4 translate-y-4"></div>
             <img 
               src={IMAGES.HOME_ABOUT_BG} 
               alt="Bakery Interior" 
               className="relative w-full h-[500px] object-cover rounded-[2.5rem] shadow-2xl border-4 border-white rotate-[-2deg] hover:rotate-0 transition-transform duration-700" 
             />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-bakery-100 text-bakery-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Heart size={28} fill="currentColor" className="opacity-80" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To serve the freshest, softest, and most delicious baked goods in Garissa while uplifting our community through employment and charity.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Star size={28} fill="currentColor" className="opacity-80" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Values</h3>
            <p className="text-slate-600 leading-relaxed">
              Quality, Hygiene, Hospitality, and Tradition. We treat every customer like a guest in our own home, serving only what we would eat ourselves.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <span className="text-bakery-500 font-bold uppercase tracking-widest text-sm">The Magicians</span>
          <h2 className="text-4xl font-heading font-bold text-slate-900 mt-2 mb-12">Meet Our Team</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Nimco Abdi", role: "Founder & Manager", img: IMAGES.TEAM_NIMCO },
              { name: "Asha Khalif", role: "Head Baker", img: IMAGES.TEAM_ASHA },
              { name: "Mohamed Hussein", role: "Customer Service", img: IMAGES.TEAM_MOHAMED }
            ].map((member, idx) => (
              <div key={idx} className="group">
                <div className="relative mb-6 inline-block">
                  <div className="absolute inset-0 bg-bakery-500 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg relative z-10">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                    />
                  </div>
                  <div className="absolute bottom-2 right-2 z-20 bg-white p-2 rounded-full shadow-md text-bakery-500">
                    <Users size={20} />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-slate-900 group-hover:text-bakery-600 transition-colors">{member.name}</h4>
                <p className="text-slate-500 font-medium uppercase text-sm tracking-wide mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Quote */}
        <div className="bg-bakery-900 rounded-[3rem] p-12 text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
           <div className="relative z-10 max-w-3xl mx-auto">
             <p className="text-2xl md:text-3xl font-heading font-bold text-white leading-relaxed mb-6">
               "We don't just bake bread; we bake memories. Every bite is a taste of home."
             </p>
             <p className="text-bakery-400 font-bold text-lg">- The Tawakal Family</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default About;