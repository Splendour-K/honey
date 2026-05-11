import React from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-brand-cream-dark/30 p-12 md:p-20 rounded-[4rem] border border-brand-black/5 shadow-sm relative overflow-hidden"
        >
          {/* Decorative Background Element */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-gold/5 rounded-full blur-[80px]" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center shadow-lg shadow-brand-gold/20">
              <CheckCircle2 color="white" size={40} strokeWidth={1.5} />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-serif mb-6 italic"
          >
            Sweet Success.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-brand-black/70 text-lg mb-12 leading-relaxed"
          >
            Your order has been received and is now being prepared with care in our hive. We'll send you a confirmation as soon as it ships.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12"
          >
            <a 
              href="https://wa.me/2349130143825" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-white border border-brand-black/5 p-4 rounded-2xl hover:border-brand-gold transition-all group"
            >
              <MessageCircle size={20} className="text-brand-gold" />
              <span className="text-xs font-bold uppercase tracking-widest">WhatsApp Us</span>
            </a>
            <a 
              href="mailto:info@honidrop.com"
              className="flex items-center justify-center gap-3 bg-white border border-brand-black/5 p-4 rounded-2xl hover:border-brand-gold transition-all"
            >
              <Mail size={20} className="text-brand-gold" />
              <span className="text-xs font-bold uppercase tracking-widest">Email Support</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-brand-black/20 pb-2 hover:border-brand-gold transition-all group"
            >
              Return to Home <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="mt-16 flex items-center justify-center gap-2 text-[10px] text-brand-black/30 font-bold uppercase tracking-widest">
            <Heart size={12} fill="currentColor" /> Hand-packed with love
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ThankYou;
