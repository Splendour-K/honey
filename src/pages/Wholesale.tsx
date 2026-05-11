import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Wholesale = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const company = formData.get('company');
    const businessType = formData.get('businessType');
    const volume = formData.get('volume');
    const details = formData.get('details');

    const subject = `Wholesale Inquiry: ${company} (${firstName} ${lastName})`;
    const body = `Name: ${firstName} ${lastName}\nCompany: ${company}\nBusiness Type: ${businessType}\nVolume: ${volume}\n\nDetails:\n${details}`;
    
    window.location.href = `mailto:splendourkalu0@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <header className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
          <p className="text-brand-gold uppercase tracking-[0.4em] font-bold text-[10px] md:text-xs mb-6 md:mb-8">Business & Partnership</p>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif mb-6 md:mb-8 italic leading-tight">Elevate Your Menu.</h1>
          <p className="text-base md:text-xl text-brand-black/80 leading-relaxed font-medium">
            From luxury hotels to boutique cafes, Honidrop is the premium choice for single-serve honey. Better for your brand, better for your guests.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-6xl mx-auto items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-serif mb-6">Why Partner with Us?</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-brand-gold/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="font-serif text-xl text-brand-gold font-bold">01</span>
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2 text-brand-black">Eliminate Mess</h3>
                    <p className="text-brand-black/70 text-sm font-medium">No more sticky tables or wasted honey. Our sachets are the cleanest solution for your staff and customers.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-brand-gold/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="font-serif text-xl text-brand-gold font-bold">02</span>
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2 text-brand-black">Premium Branding</h3>
                    <p className="text-brand-black/70 text-sm font-medium">Our award-winning packaging adds a touch of modern luxury to any tea tray or breakfast spread.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-brand-gold/20 rounded-xl flex items-center justify-center shrink-0">
                    <span className="font-serif text-xl text-brand-gold font-bold">03</span>
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-widest text-sm mb-2 text-brand-black">Volume Discounts</h3>
                    <p className="text-brand-black/70 text-sm font-medium">Tiered pricing for businesses of all sizes, from local tea shops to international hotel chains.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-brand-cream border border-brand-black/5 rounded-3xl space-y-6">
              <h3 className="font-serif text-2xl font-bold">Get in Touch</h3>
              <div className="flex items-center gap-4 text-brand-black/70">
                <Mail size={18} />
                <span className="text-sm font-medium">wholesale@honidrop.com</span>
              </div>
              <div className="flex items-center gap-4 text-brand-black/70">
                <Phone size={18} />
                <span className="text-sm font-medium">+234 913 014 3825</span>
              </div>
              <div className="flex items-center gap-4 text-brand-black/70 font-medium">
                <MapPin size={18} />
                <span className="text-sm">Abia, Nigeria & Dallas, Texas</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-brand-black/10"
          >
            <h2 className="text-2xl md:text-3xl font-serif mb-6 md:mb-8 italic text-center">Inquiry Form</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-70 ml-1">First Name</label>
                  <input name="firstName" required type="text" className="w-full bg-white border border-brand-black/20 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-70 ml-1">Last Name</label>
                  <input name="lastName" required type="text" className="w-full bg-white border border-brand-black/20 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-70 ml-1">Company Name</label>
                <input name="company" required type="text" className="w-full bg-white border border-brand-black/20 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-70 ml-1">Business Type</label>
                <select name="businessType" className="w-full bg-white border border-brand-black/20 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all appearance-none">
                  <option>Cafe / Restaurant</option>
                  <option>Hotel / Hospitality</option>
                  <option>Office / Corporate</option>
                  <option>Retail / Boutique</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-70 ml-1">Estimated Monthly Volume</label>
                <select name="volume" className="w-full bg-white border border-brand-black/20 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all appearance-none">
                  <option>100 - 500 Sachets</option>
                  <option>500 - 2,000 Sachets</option>
                  <option>2,000 - 10,000 Sachets</option>
                  <option>10,000+ Sachets</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest opacity-70 ml-1">Additional Details</label>
                <textarea name="details" required rows={4} className="w-full bg-white border border-brand-black/20 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-black text-white py-5 rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-gold hover:shadow-xl transition-all">
                Submit Inquiry <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
