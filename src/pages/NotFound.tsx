import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center p-6">
      <div className="text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative inline-block mb-12"
        >
          {/* A stylized honey pot outline for 404 */}
          <svg viewBox="0 0 100 100" className="w-64 h-64 fill-none stroke-brand-gold stroke-[2] opacity-20">
            <path d="M30 20 h40 M35 20 v10 M65 20 v10 M35 30 a30 40 0 1 0 30 0" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-[12rem] font-serif italic text-brand-black leading-none select-none">404</h1>
          </div>
        </motion.div>
        
        <h2 className="text-4xl font-serif mb-6 italic">Even the bees get lost sometimes.</h2>
        <p className="text-brand-black/50 mb-12 max-w-md mx-auto leading-relaxed">
          The page you're looking for has flown away. Let's get you back to the swarm.
        </p>
        
        <Link to="/" className="inline-flex items-center gap-4 bg-brand-black text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-brand-gold transition-all shadow-xl group">
          Go Home <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
