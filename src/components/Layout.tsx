import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Instagram, Twitter, Linkedin, Music2 } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-black py-3 md:py-4 shadow-xl' : 'bg-brand-black/90 py-5 md:py-6'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center text-white">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-serif text-xl md:text-2xl tracking-tighter font-bold">
            Honi<span className="text-brand-gold">drop</span>
          </Link>
          <div className="hidden md:flex gap-8 text-[11px] font-bold tracking-[0.2em] uppercase text-white/70">
            <Link to="/shop" className={`hover:text-brand-gold transition-colors ${location.pathname === '/shop' ? 'text-brand-gold' : ''}`}>Shop All</Link>
            <Link to="/story" className={`hover:text-brand-gold transition-colors ${location.pathname === '/story' ? 'text-brand-gold' : ''}`}>Our Story</Link>
            <Link to="/wholesale" className={`hover:text-brand-gold transition-colors ${location.pathname === '/wholesale' ? 'text-brand-gold' : ''}`}>Wholesale</Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/shop" className="hidden sm:block bg-brand-gold text-white px-6 md:px-8 py-2 md:py-2.5 rounded-full text-[10px] md:text-[11px] font-bold uppercase tracking-widest hover:bg-brand-gold/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap">
            Shop Now
          </Link>
          <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={20} className="md:w-6 md:h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[55]"
            />
            <motion.div 
              key="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-[400px] bg-brand-cream z-[60] p-8 flex flex-col gap-8 shadow-2xl"
            >
              <div className="flex justify-end">
                <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
              </div>
              <div className="flex flex-col gap-6 text-4xl font-serif">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/story">Our Story</Link>
                <Link to="/wholesale">Wholesale</Link>
              </div>
              <Link to="/shop" className="mt-auto bg-brand-black text-white p-6 rounded-2xl font-bold flex items-center justify-between uppercase tracking-widest text-sm translate-y-0 hover:bg-brand-gold transition-all">
                Shop Now <ArrowRight />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <>
      <section className="py-16 md:py-24 border-t border-brand-black/10 bg-brand-cream-dark/50">
        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-12 text-center md:text-left">
           <div>
             <h3 className="font-serif text-2xl md:text-3xl mb-4 italic">Experience the drop.</h3>
             <p className="text-brand-black/70 mb-8 text-sm md:text-base font-medium">Subscribe for exclusive releases and honey-infused recipes.</p>
             <div className="flex flex-col sm:flex-row max-w-sm mx-auto md:mx-0 shadow-sm rounded-2xl md:rounded-full overflow-hidden border border-brand-black/10 bg-white">
               <input type="email" placeholder="Email Address" className="bg-transparent px-6 py-4 w-full focus:outline-none text-sm placeholder:text-brand-black/30" />
               <button className="bg-brand-black text-white px-8 py-4 font-bold text-[10px] md:text-xs uppercase tracking-widest hover:bg-brand-gold transition-colors shrink-0">Join Swarm</button>
             </div>
           </div>
           <div className="md:col-span-2 grid grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 text-[9px] md:text-[11px] font-bold uppercase tracking-widest text-left">
             <div>
               <h4 className="mb-6 opacity-70">Explore</h4>
               <ul className="space-y-4 text-brand-black/80">
                 <li><Link to="/shop" className="hover:text-brand-gold transition-colors">Shop All</Link></li>
                 <li><Link to="/story" className="hover:text-brand-gold transition-colors">Our Honey</Link></li>
                 <li><Link to="/wholesale" className="hover:text-brand-gold transition-colors">Wholesale</Link></li>
               </ul>
             </div>
             <div>
               <h4 className="mb-6 opacity-70">Support</h4>
               <ul className="space-y-4 text-brand-black/80">
                 <li><Link to="/shipping" className="hover:text-brand-gold transition-colors">Shipping</Link></li>
                 <li><Link to="/shipping" className="hover:text-brand-gold transition-colors">Returns</Link></li>
                 <li><Link to="/faq" className="hover:text-brand-gold transition-colors">FAQ</Link></li>
               </ul>
             </div>
             <div className="col-span-2 lg:col-span-1 border-t md:border-t-0 pt-8 md:pt-0">
               <h4 className="mb-6 opacity-70 text-center md:text-left">Follow Us</h4>
               <p className="mb-6 lowercase tracking-normal text-base font-serif italic text-center md:text-left opacity-80 underline decoration-brand-gold/30">
                 <a href="https://www.tiktok.com/@honidrop_africa" target="_blank" rel="noopener noreferrer">@honidrop_africa</a>
               </p>
               <div className="flex justify-center md:justify-start gap-4">
                  <a href="https://www.instagram.com/honidrop.africa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-white border border-brand-black/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all cursor-pointer shadow-sm">
                    <Instagram size={18} />
                  </a>
                  <a href="https://www.tiktok.com/@honidrop_africa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-white border border-brand-black/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all cursor-pointer shadow-sm">
                    <Music2 size={18} />
                  </a>
                  <a href="https://twitter.com/honidrop" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-white border border-brand-black/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all cursor-pointer shadow-sm">
                    <Twitter size={18} />
                  </a>
               </div>
             </div>
           </div>
        </div>
      </section>

      <footer className="py-10 md:py-12 bg-brand-cream border-t border-brand-black/10">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] opacity-60 text-center md:text-left">
           <p>© 2024 Honidrop. All rights reserved.</p>
           <div className="flex flex-wrap justify-center gap-4 md:gap-8">
             <Link to="/faq" className="hover:text-brand-gold transition-colors">Privacy Policy</Link>
             <Link to="/faq" className="hover:text-brand-gold transition-colors">Terms of Service</Link>
           </div>
           <p className="italic">Harvested with Love in Texas & Nigeria</p>
        </div>
      </footer>
    </>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};
