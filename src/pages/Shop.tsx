import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
const products = [
  {
    id: 'cream',
    title: 'Original Cream',
    tag: 'Best Seller',
    color: 'cream',
    images: [
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90d6ad5b.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-singers-selar.com-69fa87da599e9.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90dd5203.png'
    ],
    desc: 'Our signature wildflower honey. Light, floral, and perfectly balanced.',
    selarUrl: 'https://honidrop.selar.com/2c202n806k'
  },
  {
    id: 'noir',
    title: 'Midnight Noir',
    tag: 'Limited Edition',
    color: 'black',
    images: [
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6eae7edd.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6ea84cc2.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6eb4bd50.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6ec1ca23.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6ebadf9e.png'
    ],
    desc: 'Deep, rich, and complex honey harvested from high-altitude blooms.',
    selarUrl: 'https://honidrop.selar.com/83skp55p55'
  }
];

const ProductCard = ({ product, index }: { product: typeof products[0], index: number, key?: any }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <div className={`aspect-[4/3] rounded-[2rem] md:rounded-3xl overflow-hidden mb-6 relative border border-brand-black/5 shadow-sm group-hover:shadow-2xl transition-all duration-500 ${product.color === 'cream' ? 'bg-brand-cream' : 'bg-[#151515]'}`}>
            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
              <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-3 py-1 md:px-4 md:py-1.5 rounded-full ${product.color === 'cream' ? 'bg-brand-black text-white' : 'bg-brand-gold text-white'}`}>
                {product.tag}
              </span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  src={product.images[currentImageIndex]} 
                  alt={product.title} 
                  className="w-32 md:w-48 h-auto object-contain transform group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>
          </div>
        </Link>
        
        {/* Slider Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 z-30">
          {product.images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.preventDefault();
                setCurrentImageIndex(i);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all ${currentImageIndex === i ? 'bg-brand-gold w-4' : 'bg-brand-black/20'}`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 px-2">
        <div className="flex-1">
          <h3 className="font-serif text-2xl md:text-3xl mb-1 md:mb-2 text-brand-black italic">{product.title}</h3>
          <p className="text-xs md:text-sm text-brand-black/70 leading-relaxed font-medium line-clamp-2 md:line-clamp-none">{product.desc}</p>
        </div>
        <div className="w-full sm:w-auto text-left sm:text-right">
          <a 
            href={product.selarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto justify-center bg-brand-black text-white px-8 py-3.5 md:py-4 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-brand-gold transition-all shadow-lg active:scale-95 transform mt-1 md:mt-2"
          >
            Buy Now
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export const Shop = () => {
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <header className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-7xl font-serif mb-4 md:mb-6 italic leading-tight">The Collection</h1>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8">
            <p className="text-brand-black/80 max-w-lg text-base md:text-lg font-medium">
              Every drop is a testament to the purity of nature. Explore our curated selection of single-serve honey sachets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/60" size={16} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-brand-cream border border-brand-black/10 rounded-full py-2.5 md:py-3 pl-10 md:pl-12 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                />
              </div>
              <button className="flex items-center justify-center gap-2 border border-brand-black/10 rounded-full py-2.5 md:py-3 px-6 text-[10px] md:text-sm font-bold uppercase tracking-widest hover:bg-black/5 transition-all">
                <Filter size={16} /> Filter
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};
