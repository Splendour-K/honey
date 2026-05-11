import React from 'react';
import { motion } from 'motion/react';
import { Truck, RotateCcw, ShieldCheck, Globe } from 'lucide-react';

export const Shipping = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <header className="mb-20">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif italic mb-8">Shipping & <br />Returns</h1>
          <div className="h-1 w-24 bg-brand-gold rounded-full" />
        </header>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <section className="bg-brand-cream-dark/30 p-12 rounded-[3rem] border border-brand-black/10">
            <Truck className="text-brand-gold mb-6" size={40} />
            <h2 className="text-4xl font-serif mb-6">Delivery Basics</h2>
            <div className="space-y-4 text-brand-black/80 leading-relaxed font-medium">
              <p>Standard Shipping (3-5 business days): $8.00</p>
              <p>Free Standard Shipping on orders over $75.</p>
              <p>Express Shipping (1-2 business days): $15.00</p>
              <p>Orders are typically processed within 24 hours of placement, excluding weekends.</p>
            </div>
          </section>

          <section className="bg-brand-cream-dark/50 p-12 rounded-[3rem] border border-brand-black/10 shadow-sm">
            <RotateCcw className="text-brand-gold mb-6" size={40} />
            <h2 className="text-4xl font-serif mb-6">Our Policy</h2>
            <div className="space-y-4 text-brand-black/80 leading-relaxed font-medium">
              <p>We stand by our honey with a <strong>30-Day Money-Back Guarantee</strong>. If you're not completely satisfied with your first order, contact us for a full refund—no returns necessary.</p>
              <p>For damaged items or incorrect orders, please reach out to our team within 14 days of delivery for an immediate replacement.</p>
            </div>
          </section>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {[
             { icon: ShieldCheck, title: "Secure Transit", text: "Every shipment is insured and tracked from Hive to Home." },
             { icon: Globe, title: "Carbon Neutral", text: "We offset the carbon footprint of every single delivery." },
             { icon: Truck, title: "International", text: "Currently only shipping within North America. Global expansion coming soon." }
           ].map((feature, i) => (
             <div key={i} className="p-8 border border-brand-black/10 rounded-3xl group hover:border-brand-gold transition-colors">
               <feature.icon className="text-brand-black/60 group-hover:text-brand-gold transition-colors mb-4" size={24} />
               <h3 className="font-serif text-xl mb-2 text-brand-black">{feature.title}</h3>
               <p className="text-xs text-brand-black/70 leading-relaxed font-medium">{feature.text}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
