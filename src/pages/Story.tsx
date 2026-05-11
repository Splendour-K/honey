import React from 'react';
import { motion } from 'motion/react';
import { Heart, Globe, Shield } from 'lucide-react';

export const Story = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.header 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <p className="text-brand-gold uppercase tracking-[0.4em] font-bold text-xs mb-8">Our Heritage</p>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif mb-8 italic">Better than Gold.</h1>
            <p className="text-xl text-brand-black/80 italic leading-relaxed">
              "Honidrop was born from a simple observation: nature's most perfect fuel was trapped in heavy jars and sticky spoons."
            </p>
          </motion.header>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
             <div className="aspect-[3/4] bg-brand-gold/10 rounded-3xl overflow-hidden shadow-2xl border border-brand-black/10">
               <img 
                 src="https://files.selar.co/product-images/2026/products/honidrop/honiydrop-honey-improve-y-selar.com-69faa90dd5203.png" 
                 alt="The Harvest" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                 referrerPolicy="no-referrer"
               />
             </div>
             <div>
               <h2 className="text-4xl font-serif mb-6">The Modern Harvest</h2>
               <p className="text-brand-black/70 leading-relaxed mb-6">
                 We partnered with generations-old beekeepers in Abia, Nigeria and North Texas to rethink how honey is consumed. Our mission was to preserve the raw, bio-active properties of honey while making it compatible with a modern, fast-paced life.
               </p>
               <p className="text-brand-black/70 leading-relaxed mb-8">
                 Unlike commercial honey that is often ultra-filtered and pasteurized, HoniyDrop is 100% raw. We cold-press our honey to ensure every drop contains the natural enzymes and pollen that make real honey a superfood.
               </p>
               <div className="flex gap-8">
                 <div className="text-center">
                   <p className="text-3xl font-serif text-brand-gold">24k</p>
                   <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Bees/Hive</p>
                 </div>
                 <div className="text-center">
                   <p className="text-3xl font-serif text-brand-gold">100%</p>
                   <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Raw Honey</p>
                 </div>
                 <div className="text-center">
                   <p className="text-3xl font-serif text-brand-gold">0</p>
                   <p className="text-[10px] uppercase font-bold tracking-widest opacity-70">Additives</p>
                 </div>
               </div>
             </div>
          </div>

          <div className="bg-brand-black text-brand-cream rounded-[3rem] p-12 md:p-20 mb-32 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-[100px]" />
            <div className="relative z-10 grid md:grid-cols-3 gap-12 text-center md:text-left">
              <div>
                <Heart className="text-brand-gold mb-6 mx-auto md:mx-0" size={32} />
                <h3 className="text-2xl font-serif mb-4">Ethically Sourced</h3>
                <p className="text-brand-cream/80 text-sm leading-relaxed font-medium">
                  We verify every hive. Our bees are treated with respect, and their health is our primary metric of success.
                </p>
              </div>
              <div>
                <Shield className="text-brand-gold mb-6 mx-auto md:mx-0" size={32} />
                <h3 className="text-2xl font-serif mb-4">Lab Tested</h3>
                <p className="text-brand-cream/80 text-sm leading-relaxed font-medium">
                  Every batch is tested for purity, ensuring no heavy metals, pesticides, or syrupy fillers ever reach your sachet.
                </p>
              </div>
              <div>
                <Globe className="text-brand-gold mb-6 mx-auto md:mx-0" size={32} />
                <h3 className="text-2xl font-serif mb-4">Planet First</h3>
                <p className="text-brand-cream/80 text-sm leading-relaxed font-medium">
                  Our sachets use 40% less material than traditional jars and are fully recyclable through our partnership with TerraCycle.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
             <h2 className="text-4xl md:text-5xl font-serif mb-12 italic">Meet the Collective.</h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
                {[
                  { name: "Splendour K", role: "Founder", img: "https://ghea21.org/media/osun-assets/user-assets/images/Splendour-edit.png", bio: "Visionary behind the mess-free honey revolution." },
                  { name: "Elena R", role: "Creative Director", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400", bio: "Architect of the Honidrop visual language." },
                  { name: "David S", role: "Head of Sourcing", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400", bio: "Curating the finest wildflowers globally." },
                  { name: "Sarah C", role: "Community Lead", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400", bio: "Connecting the swarm, one drop at a time." },
                  { name: "Marcus T", role: "Tech Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400", bio: "Optimizing the digital hive experience." },
                  { name: "Linda M", role: "Operations", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400", bio: "Ensuring every ritual arrives on time." }
                ].map((member, i) => (
                  <div key={i} className="group text-center">
                    <div className="aspect-[4/5] bg-brand-cream border border-brand-black/5 rounded-[1.5rem] md:rounded-[2rem] mb-4 md:mb-6 overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-700 relative">
                      <img 
                        src={member.img} 
                        alt={member.name} 
                        className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-110" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-gold/0 group-hover:bg-brand-gold/10 transition-colors duration-500" />
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl mb-1 italic">{member.name}</h3>
                    <p className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] text-brand-gold mb-2 md:mb-3">{member.role}</p>
                    <p className="text-[10px] md:text-xs text-brand-black/60 font-medium italic hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500 px-4">{member.bio}</p>
                  </div>
                ))}
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};
