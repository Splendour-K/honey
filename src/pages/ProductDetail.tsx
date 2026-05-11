import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Leaf, ChevronLeft, ChevronRight, ArrowRight, ShoppingCart, Facebook, Twitter, Share2, CornerRightUp } from 'lucide-react';
const products = {
  cream: {
    id: 'cream',
    title: 'Cream Edition',
    tag: 'Best Seller',
    color: 'cream',
    price: '₦12,500',
    images: [
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90d6ad5b.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-singers-selar.com-69fa87da599e9.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90dd5203.png'
    ],
    desc: 'Our signature wildflower honey. Light, floral, and perfectly balanced.',
    details: 'Harvested from the lush landscapes of Abia, Nigeria and the rolling hills of North Texas, our Original Cream edition features a smooth, velvet-like texture and a clear, golden hue. Each sachet contains 15g of 100% raw, unpasteurized honey.',
    features: ['100% Raw Wildflower Honey', 'Mess-Free Torn Edge', 'Travel Friendly', 'Sustainable Sourcing'],
    selarUrl: 'https://honidrop.selar.com/2c202n806k'
  },
  noir: {
    id: 'noir',
    title: 'Noir Edition',
    tag: 'Limited Release',
    color: 'black',
    price: '₦15,000',
    images: [
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6eae7edd.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6ea84cc2.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6eb4bd50.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6ec1ca23.png',
      'https://files.selar.co/product-images/2026/products/honidrop/honiydrop-box-100-pure-ho-selar.com-69faa6ebadf9e.png'
    ],
    desc: 'Deep, rich, and complex honey harvested from high-altitude blooms.',
    details: 'The Noir edition is for the true honey connoisseur. Harvested later in the season from mountain flora in Abia State and North Texas, it possesses a darker color and deep caramel undertones that pair perfectly with bold teas and aged cheeses.',
    features: ['Single-Origin Mountain Honey', 'Limited Batch Run', 'Cold-Pressed Purity', 'Eco-Conscious Packaging'],
    selarUrl: 'https://honidrop.selar.com/83skp55p55'
  }
};

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products[id as keyof typeof products] || products.cream;
  const [activeTab, setActiveTab] = useState('description');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for next, -1 for previous

  const nextImage = () => {
    setDirection(1);
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setDirection(-1);
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };
  const [showSticky, setShowSticky] = useState(true);
  const buyButtonRef = useRef<HTMLAnchorElement>(null);

  // No scroll effect needed if it should appear immediately/persistently on mobile

  const shareUrl = window.location.href;
  const shareText = `Check out HoniyDrop ${product.title} - 100% Raw Wildflower Honey!`;

  const shareOnSocial = (platform: 'facebook' | 'twitter' | 'pinterest') => {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
        break;
      case 'pinterest':
        url = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&media=${encodeURIComponent(product.images[0])}&description=${encodeURIComponent(shareText)}`;
        break;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-24 md:pt-32 pb-20 md:pb-24 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <nav className="hidden md:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest mb-8">
          <Link to="/" className="opacity-40 hover:opacity-100 transition-opacity">Home</Link>
          <span className="opacity-20">/</span>
          <Link to="/shop" className="opacity-40 hover:opacity-100 transition-opacity">Shop</Link>
          <span className="opacity-20">/</span>
          <span className="opacity-100">{product.title}</span>
        </nav>

        <Link to="/shop" className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-70 hover:opacity-100 transition-opacity mb-8 md:mb-12">
          <ChevronLeft size={14} className="md:w-4 md:h-4" /> Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-start mb-16 md:mb-24">
           {/* Mobile Header: Title & Tag (Fixed above image on mobile) */}
           <div className="md:hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/20 text-brand-black rounded-full text-[9px] font-bold uppercase tracking-widest mb-3">
                <Star size={10} fill="#D4AF37" className="text-brand-gold" /> {product.tag}
              </div>
              <h1 className="text-4xl font-serif mb-1 italic leading-tight">{product.title}</h1>
              <p className="text-brand-black/60 text-[11px] font-medium italic opacity-80 mb-6">Honidrop Ritual No. {product.color === 'cream' ? '01' : '02'}</p>
           </div>

            {/* Product Image Gallery */}
            <div className="space-y-4 md:space-y-6">
              <div className="relative group/gallery">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`aspect-square rounded-[2rem] md:rounded-[3rem] overflow-hidden flex items-center justify-center p-8 md:p-12 border border-brand-black/10 shadow-inner relative ${product.color === 'cream' ? 'bg-white' : 'bg-[#151515]'}`}
                >
                  <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.img 
                      key={currentImageIndex}
                      custom={direction}
                      variants={{
                        enter: (direction: number) => ({
                          x: direction > 0 ? 300 : -300,
                          opacity: 0,
                          scale: 0.8
                        }),
                        center: {
                          zIndex: 1,
                          x: 0,
                          opacity: 1,
                          scale: 1
                        },
                        exit: (direction: number) => ({
                          zIndex: 0,
                          x: direction < 0 ? 300 : -300,
                          opacity: 0,
                          scale: 0.8
                        })
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 },
                        scale: { duration: 0.3 }
                      }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={1}
                      onDragEnd={(_, { offset, velocity }) => {
                        const swipe = Math.abs(offset.x) > 50 || Math.abs(velocity.x) > 500;
                        if (swipe && offset.x > 0) {
                          prevImage();
                        } else if (swipe && offset.x < 0) {
                          nextImage();
                        }
                      }}
                      src={product.images[currentImageIndex]} 
                      alt={product.title} 
                      className="w-full h-full object-contain filter drop-shadow-2xl cursor-grab active:cursor-grabbing"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>

                  {/* Navigation Arrows */}
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-10">
                    <button 
                      onClick={(e) => { e.stopPropagation(); prevImage(); }}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-gold flex items-center justify-center text-white shadow-xl pointer-events-auto hover:bg-brand-gold/80 transition-all active:scale-90"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} className="md:w-6 md:h-6" />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); nextImage(); }}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-gold flex items-center justify-center text-white shadow-xl pointer-events-auto hover:bg-brand-gold/80 transition-all active:scale-90"
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} className="md:w-6 md:h-6" />
                    </button>
                  </div>
                </motion.div>
                
                {/* Controls */}
                <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setDirection(i > currentImageIndex ? 1 : -1);
                        setCurrentImageIndex(i);
                      }}
                      className={`h-1.5 md:h-2 rounded-full transition-all ${currentImageIndex === i ? 'bg-brand-gold w-4 md:w-6' : 'bg-brand-black/20 w-1.5 md:w-2'}`}
                    />
                  ))}
                </div>
              </div>

             <div className="grid grid-cols-2 gap-4 md:gap-6">
               {product.images.map((img, i) => (
                 <button 
                   key={i}
                   onClick={() => {
                     setDirection(i > currentImageIndex ? 1 : -1);
                     setCurrentImageIndex(i);
                   }}
                   className={`aspect-square rounded-2xl md:rounded-3xl border transition-all overflow-hidden p-4 flex items-center justify-center ${currentImageIndex === i ? 'border-brand-gold ring-2 ring-brand-gold/20' : 'border-brand-black/5 hover:border-brand-black/20'} ${product.color === 'cream' ? 'bg-white' : 'bg-[#151515]'}`}
                 >
                   <img src={img} alt={`${product.title} view ${i + 1}`} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                 </button>
               ))}
             </div>
           </div>
 
           {/* Product Info */}
           <div className="pt-4 lg:pl-4">
             <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/20 text-brand-black rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm border border-brand-gold/10">
               <Star size={12} fill="#D4AF37" className="text-brand-gold" /> {product.tag}
             </div>
             <h1 className="hidden md:block text-5xl lg:text-7xl font-serif mb-6 italic leading-tight">{product.title}</h1>
             <p className="text-brand-black/70 mb-10 text-base md:text-lg leading-relaxed font-medium">{product.desc}</p>
             
             <div className="flex flex-col gap-6 mb-12">
               <div className="flex items-center justify-between md:justify-start gap-8 border-b border-brand-black/10 pb-8">
                 <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 mb-1">Price</span>
                    <span className="text-4xl lg:text-5xl font-serif italic text-brand-black">{product.price}</span>
                 </div>
                 <div className="h-12 w-[1px] bg-brand-black/10 hidden md:block" />
                 <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 mb-1">Rating</span>
                    <div className="flex items-center text-brand-gold">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                      <span className="ml-3 text-[10px] font-bold text-brand-black/80 uppercase tracking-widest">2.4k+ Verified</span>
                    </div>
                 </div>
               </div>

               <div className="space-y-4">
                 <a 
                  ref={buyButtonRef}
                  href={product.selarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-brand-black text-white py-5 rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-gold hover:shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:-translate-y-1 transition-all duration-500 shadow-xl active:scale-95 text-sm"
                 >
                   Secure Checkout Now <ArrowRight size={18} />
                 </a>
                 <div className="flex items-center justify-center gap-2 opacity-40">
                   <ShieldCheck size={12} />
                   <p className="text-[9px] uppercase tracking-[0.3em] font-bold">
                     Encrypted Transaction via Selar
                   </p>
                 </div>
               </div>

               {/* Founder's Note */}
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="p-6 bg-brand-cream-dark/20 rounded-[2.5rem] border border-brand-black/5 flex items-center gap-6 group hover:border-brand-gold transition-all duration-500 cursor-default"
               >
                  <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-brand-gold/30 group-hover:border-brand-gold transition-colors shadow-lg">
                     <img 
                        src="https://ghea21.org/media/osun-assets/user-assets/images/Splendour-edit.png" 
                        alt="Splendour K" 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110" 
                        referrerPolicy="no-referrer"
                     />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold mb-1">A Note from Splendour</p>
                    <p className="text-xs font-serif italic text-brand-black/80 leading-relaxed mb-1">
                      "Every drop is captured with the intent of bringing you nature's purest energy, without the mess."
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-widest opacity-40">— Founder, Splendour K</p>
                  </div>
               </motion.div>
 
               {/* Social Sharing */}
               <div className="flex items-center justify-center md:justify-start gap-8 pt-4">
                 <span className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40">Share Ritual:</span>
                 <div className="flex gap-8">
                   <button 
                     onClick={() => shareOnSocial('facebook')}
                     className="text-brand-black/40 hover:text-brand-black hover:scale-110 transition-all"
                     title="Share on Facebook"
                   >
                     <Facebook size={18} />
                   </button>
                   <button 
                     onClick={() => shareOnSocial('twitter')}
                     className="text-brand-black/40 hover:text-brand-black hover:scale-110 transition-all"
                     title="Share on X (Twitter)"
                   >
                     <Twitter size={18} />
                   </button>
                   <button 
                     onClick={() => shareOnSocial('pinterest')}
                     className="text-brand-black/40 hover:text-brand-black hover:scale-110 transition-all"
                     title="Share on Pinterest"
                   >
                     <Share2 size={18} />
                   </button>
                 </div>
               </div>
            </div>

             <div className="border-t border-brand-black/10 pt-10">
               <div className="flex gap-6 md:gap-12 mb-8 text-[11px] font-bold uppercase tracking-[0.2em] overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2 md:mx-0 md:px-0">
                 <button 
                  onClick={() => setActiveTab('description')}
                  className={`pb-2 border-b-2 transition-all flex-shrink-0 ${activeTab === 'description' ? 'border-brand-gold text-brand-gold' : 'border-transparent opacity-60'}`}
                 >
                   Description
                 </button>
                 <button 
                  onClick={() => setActiveTab('features')}
                  className={`pb-2 border-b-2 transition-all flex-shrink-0 ${activeTab === 'features' ? 'border-brand-gold text-brand-gold' : 'border-transparent opacity-60'}`}
                 >
                   Features
                 </button>
                 <button 
                  onClick={() => setActiveTab('shipping')}
                  className={`pb-2 border-b-2 transition-all flex-shrink-0 ${activeTab === 'shipping' ? 'border-brand-gold text-brand-gold' : 'border-transparent opacity-60'}`}
                 >
                   Sustainability
                 </button>
               </div>
               
               <AnimatePresence mode="wait">
                 {activeTab === 'description' && (
                   <motion.div 
                     key="desc"
                     initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                     className="text-sm text-brand-black/60 leading-relaxed"
                   >
                     {product.details}
                   </motion.div>
                 )}
                 {activeTab === 'features' && (
                   <motion.ul 
                     key="feat"
                     initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                     className="grid grid-cols-1 gap-4"
                   >
                     {product.features.map((f, i) => (
                       <li key={i} className="flex items-center gap-3 text-sm text-brand-black/70">
                         <ShieldCheck className="text-brand-gold" size={18} /> {f}
                       </li>
                     ))}
                   </motion.ul>
                 )}
                 {activeTab === 'shipping' && (
                   <motion.div 
                     key="ship"
                     initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                     className="text-sm text-brand-black/60 leading-relaxed"
                   >
                     We believe in ethical sourcing and minimal impact. All packaging is 100% recyclable, and our honey is harvested in partnership with generational beekeepers who prioritize bee health.
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
           </div>
        </div>

        {/* Benefits Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 py-10 md:py-16 border-y border-brand-black/10 mb-16 md:mb-24">
          <div className="flex flex-col items-center text-center p-2 md:p-4">
            <Leaf className="text-brand-gold mb-3 md:mb-4 w-5 h-5 md:w-6 md:h-6" size={24} />
            <h4 className="font-serif text-base md:text-xl mb-1 md:mb-2 text-brand-black leading-tight">Purity Guaranteed</h4>
            <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest opacity-60">100% Raw Honey</p>
          </div>
          <div className="flex flex-col items-center text-center p-2 md:p-4 border-l border-brand-black/5 lg:border-l-0">
            <ShieldCheck className="text-brand-gold mb-3 md:mb-4 w-5 h-5 md:w-6 md:h-6" size={24} />
            <h4 className="font-serif text-base md:text-xl mb-1 md:mb-2 text-brand-black leading-tight">Sustainable Hives</h4>
            <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest opacity-60">Ethical Beekeeping</p>
          </div>
          <div className="flex flex-col items-center text-center p-2 md:p-4 border-t border-brand-black/5 lg:border-t-0 lg:border-l lg:border-brand-black/5">
            <Star className="text-brand-gold mb-3 md:mb-4 w-5 h-5 md:w-6 md:h-6" size={24} />
            <h4 className="font-serif text-base md:text-xl mb-1 md:mb-2 text-brand-black leading-tight">Perfect Quality</h4>
            <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest opacity-60">30-Day Guarantee</p>
          </div>
          <div className="flex flex-col items-center text-center p-2 md:p-4 border-t border-brand-black/5 border-l border-brand-black/5 lg:border-t-0">
            <ShoppingCart className="text-brand-gold mb-3 md:mb-4 w-5 h-5 md:w-6 md:h-6" size={24} />
            <h4 className="font-serif text-base md:text-xl mb-1 md:mb-2 text-brand-black leading-tight">Recyclable</h4>
            <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-widest opacity-60">No-Waste Packaging</p>
          </div>
        </div>

        {/* You May Also Like */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-serif italic leading-tight">Discover the Collection.</h2>
            <Link to="/shop" className="text-[10px] md:text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">
              View All Products
            </Link>
          </div>
          
          <div className="grid md:grid-cols-1 max-w-xl mx-auto md:mx-0">
            {Object.values(products).filter(p => p.id !== product.id).map(otherProduct => (
              <Link key={otherProduct.id} to={`/product/${otherProduct.id}`} className="group flex flex-col md:flex-row gap-6 md:gap-8 items-center bg-brand-cream-dark/20 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-brand-black/5 hover:border-brand-gold transition-all duration-500 w-full text-center md:text-left">
                <div className={`w-32 h-32 md:w-40 md:h-40 rounded-2xl flex items-center justify-center p-4 md:p-6 ${otherProduct.color === 'cream' ? 'bg-white' : 'bg-[#151515]'} shadow-sm group-hover:shadow-xl transition-all`}>
                  <img 
                    src={otherProduct.images[0]} 
                    alt={otherProduct.title} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-2 block">{otherProduct.tag}</span>
                  <h3 className="text-2xl md:text-3xl font-serif mb-2">{otherProduct.title}</h3>
                  <p className="text-brand-black/60 text-xs md:text-sm font-medium mb-4 max-w-xs">{otherProduct.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest group-hover:text-brand-gold transition-colors">
                    Explore Edition <ArrowRight size={12} className="md:w-3.5 md:h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Mobile CTA */}
      <AnimatePresence>
        {showSticky && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-2xl border-t border-brand-black/10 px-6 py-4 md:hidden shadow-[0_-15px_35px_-5px_rgba(0,0,0,0.08)] rounded-t-[2rem]"
          >
            <div className="flex items-center gap-4 max-w-lg mx-auto">
              <div className="flex-1 min-w-0">
                <h4 className="font-serif text-sm truncate font-bold text-brand-black">{product.title}</h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-[9px] uppercase font-bold tracking-widest text-brand-black/60 italic">Available now</p>
                </div>
              </div>
              <a 
                href={product.selarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-[1.5] bg-brand-black text-white py-4 rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 text-[10px] shadow-lg shadow-brand-black/20 active:scale-95 transition-transform"
              >
                Buy Now <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
