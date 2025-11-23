import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { IMAGES } from '../assets';

const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-heading font-bold text-slate-900 mb-6">Get in Touch</h1>
            <p className="text-lg text-slate-600 mb-10">
              Have a question about a custom cake order? Want to provide feedback? 
              Visit us at Lilac Center or drop us a message.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-bakery-500"><MapPin size={24} /></div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Visit Us</h3>
                  <p className="text-slate-600">Lilac Center, Kismayo Road</p>
                  <p className="text-slate-600">Garissa CBD, Kenya</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-bakery-500"><Phone size={24} /></div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Call or WhatsApp</h3>
                  <p className="text-slate-600">+254 700 123 456</p>
                  <p className="text-slate-600">+254 722 000 000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-bakery-500"><Clock size={24} /></div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">Opening Hours</h3>
                  <p className="text-slate-600">Mon - Sat: 6:00 AM - 9:00 PM</p>
                  <p className="text-slate-600">Sunday: 7:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Name</label>
                  <input type="text" className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-bakery-400 outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Phone</label>
                  <input type="tel" className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-bakery-400 outline-none" placeholder="07..." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Subject</label>
                <select className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-bakery-400 outline-none">
                  <option>General Inquiry</option>
                  <option>Custom Cake Order</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-bakery-400 outline-none" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-bakery-500 text-white font-bold py-4 rounded-xl hover:bg-bakery-600 transition-colors shadow-lg shadow-bakery-500/20">
                Send Message
              </button>
            </form>
          </div>

        </div>
        
        {/* Google Map Embed */}
        <div className="mt-16 w-full h-96 rounded-3xl overflow-hidden shadow-lg border border-slate-200 relative bg-slate-100">
          <iframe 
            title="Tawakal Bakery Location"
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0} 
            src="https://maps.google.com/maps?q=Lilac+Centre,+Garissa&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 w-full h-full grayscale-[0.3] hover:grayscale-0 transition-all duration-500"
          ></iframe>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-md text-xs font-bold text-slate-700 pointer-events-none">
            📍 Lilac Center, Garissa
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;