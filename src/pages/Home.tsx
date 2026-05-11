import React from 'react';
import { motion } from 'motion/react';
import { Star, ChevronRight, ArrowRight, Leaf, Droplets, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 md:pt-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 items-center gap-8 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left pt-8 md:pt-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold text-white rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-6 md:mb-8 shadow-lg shadow-brand-gold/20">
            <Star size={10} fill="currentColor" /> Premium Wildflower Honey
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[1.1] mb-6 md:mb-8 italic">
            Sweetness <br />
            <span className="text-brand-gold">Redefined.</span>
          </h1>
          <p className="text-sm md:text-lg text-brand-black/70 mb-8 md:mb-10 max-w-md mx-auto md:mx-0 leading-relaxed font-medium">
            Honidrop brings you HoniyDrop—100% pure, raw honey in a single-serve, mess-free sachet. Perfect for life on the go.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link to="/shop" className="bg-brand-black text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-brand-black/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 group">
              Start Shopping <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/story" className="px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-xs md:text-sm uppercase tracking-widest border border-brand-black/10 hover:bg-black/5 transition-all flex items-center justify-center gap-2">
              Our Story
            </Link>
          </div>
          
          <div className="mt-10 md:mt-12 flex items-center justify-center md:justify-start gap-6 md:gap-8 opacity-70">
            <span className="font-bold text-[9px] md:text-[10px] uppercase tracking-widest text-brand-black/60">Featured in</span>
            <div className="flex gap-4 md:gap-6 font-serif italic text-base md:text-lg opacity-90">
              <span>Nature Monthly</span>
              <span>Wellness Today</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-square flex items-center justify-center p-4 bg-brand-gold/5 rounded-3xl"
        >
          <div className="absolute inset-0 bg-brand-gold/10 rounded-full blur-[120px] animate-pulse" />
          <img 
            src="https://files.selar.co/product-images/2026/products/honidrop/honiydrop-singers-selar.com-69fa7bcddf01c.png" 
            alt="HoniyDrop Sachet" 
            className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </section>
  );
};

const ProductCard = ({ title, color, tag, delay, id, selarUrl }: { title: string, color: 'cream' | 'black', tag: string, delay: number, id: string, selarUrl: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group cursor-pointer"
    >
      <Link to={`/product/${id}`}>
        <div className={`aspect-[4/5] mb-6 relative overflow-hidden rounded-[2rem] transition-all duration-500 border border-brand-black/10 shadow-md group-hover:shadow-2xl ${color === 'cream' ? 'bg-white' : 'bg-[#151515]'}`}>
          <div className="absolute top-4 left-4 z-20">
            <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${color === 'cream' ? 'bg-brand-black text-white shadow-lg' : 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20'}`}>
              {tag}
            </span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center p-6 md:p-8">
            <img 
              src={color === 'cream' ? "https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90d6ad5b.png" : "https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6eae7edd.png"} 
              alt={title} 
              className="w-full h-full object-contain transform group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Link>
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 px-2">
        <div className="flex-1">
          <h3 className="font-serif text-2xl md:text-3xl mb-1 text-brand-black italic">{title}</h3>
          <p className="text-xs md:text-sm text-brand-black/70 font-medium">Box of 30 Sachets</p>
        </div>
        <div className="w-full sm:w-auto">
          <a 
            href={selarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto justify-center bg-brand-black text-white px-8 py-3.5 md:py-4 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-brand-gold transition-all shadow-lg active:scale-95 transform"
          >
            Buy Now
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Guarantee Banner */}
      <section className="bg-brand-gold py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center shrink-0 border border-white/30">
               <ShieldCheck size={32} className="text-white md:hidden" />
               <ShieldCheck size={40} className="text-white hidden md:block" />
            </div>
            <div className="text-white">
              <h3 className="text-xl md:text-3xl font-serif mb-2">30-Day Money-Back Guarantee</h3>
              <p className="text-white/80 text-sm md:text-base font-medium max-w-md mx-auto md:mx-0">Not absolutely in love with your first pack? We'll refund your full order. No sticky questions asked.</p>
            </div>
          </motion.div>
        </div>
      </section>
      
      <section className="py-16 md:py-24" id="products">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
            <div className="max-w-md">
              <h2 className="text-4xl md:text-5xl font-serif mb-4 italic">Choose Your Pack</h2>
              <p className="text-brand-black/80 text-sm md:text-base font-medium">Available in our classic Original Cream and Limited Noir editions.</p>
            </div>
            <Link to="/shop" className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest group border-b border-brand-black/40 pb-1">
              View All Products <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            <ProductCard 
              id="cream"
              title="Cream Edition" 
              color="cream" 
              tag="Best Seller" 
              delay={0}
              selarUrl="https://honidrop.selar.com/2c202n806k"
            />
            <ProductCard 
              id="noir"
              title="Noir Edition" 
              color="black" 
              tag="Limited Release" 
              delay={0.2}
              selarUrl="https://honidrop.selar.com/83skp55p55"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-black text-brand-cream overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { icon: <Leaf className="text-brand-gold" />, title: "100% Raw", desc: "No additives, no preservatives. Just pure wildflower honey." },
              { icon: <Droplets className="text-brand-gold" />, title: "No Mess", desc: "Patented easy-tear sachet designed for one-handed use." },
              { icon: <ShieldCheck className="text-brand-gold" />, title: "Sustainable", desc: "Ethically sourced from trusted, local beekeepers." },
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-brand-cream/10 rounded-full flex items-center justify-center mb-6 border border-brand-cream/20 group-hover:bg-brand-gold/30 transition-all duration-300">
                  {f.icon}
                </div>
                <h3 className="text-2xl mb-4 italic">{f.title}</h3>
                <p className="text-brand-cream/80 leading-relaxed max-w-xs text-sm font-medium">{f.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-32 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <p className="text-brand-gold uppercase tracking-[0.4em] font-bold text-[10px] mb-8">The Philosophy</p>
              <h2 className="text-4xl md:text-6xl font-serif mb-12 text-brand-cream italic">Pure. Natural. Real.</h2>
              <div className="max-w-2xl mx-auto h-[1px] bg-brand-cream/20 mb-12" />
              <p className="max-w-xl mx-auto text-lg text-brand-cream/90 leading-relaxed mb-16 italic font-medium">
                "Honidrop was created for the modern adventurer who demands quality without compromise."
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <div className="aspect-square bg-brand-cream/10 rounded-3xl overflow-hidden border border-brand-cream/20 group">
                  <img 
                    src="https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90dd5203.png" 
                    alt="HoniyDrop Lifestyle" 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="aspect-square bg-brand-cream/10 rounded-3xl overflow-hidden border border-brand-cream/20 group">
                  <img 
                    src="https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90d6ad5b.png" 
                    alt="HoniyDrop Display" 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
