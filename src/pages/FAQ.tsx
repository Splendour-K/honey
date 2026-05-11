import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import React, { useState } from 'react';

const faqs = [
  {
    question: "What makes HoniyDrop different from regular honey?",
    answer: "HoniyDrop is 100% raw, unpasteurized wildflower honey packaged in single-serve, mess-free sachets. Unlike jars, our 'drops' are designed for life on the go—they won't leak in your bag and don't require a spoon."
  },
  {
    question: "Do you offer a money-back guarantee?",
    answer: "Yes. At Honidrop, we stand behind our honey. If you're not completely satisfied with your first order of HoniyDrop, just let us know within 30 days and we'll issue a full refund. No need to send anything back."
  },
  {
    question: "Does HoniyDrop honey expire?",
    answer: "Technically, raw honey never expires. However, we recommend consuming HoniyDrop within 24 months for the best taste profile and consistency. If crystallization occurs, simply warm the sachet in your hands."
  },
  {
    question: "Is the packaging recyclable?",
    answer: "We use a specialized food-grade material that is designed to keep the honey stable without the weight of glass. We are currently transitioning to a fully compostable plant-based film by 2026."
  },
  {
    question: "Where is the honey sourced from?",
    answer: "We partner with generational beekeepers across Abia, Nigeria and North Texas who practice ethical, regenerative beekeeping that prioritizes bee health over yield."
  }
];

const AccordionItem = ({ question, answer }: { question: string, answer: string, key?: React.Key }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-black/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 md:py-8 flex justify-between items-center text-left hover:text-brand-gold transition-colors group gap-4"
      >
        <span className="text-lg md:text-2xl font-serif leading-tight">{question}</span>
        <div className={`p-1.5 md:p-2 rounded-full border border-current transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}>
          {isOpen ? <Minus size={14} className="md:w-4 md:h-4" /> : <Plus size={14} className="md:w-4 md:h-4" />}
        </div>
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="pb-8 text-brand-black/80 leading-relaxed max-w-2xl font-medium">
          {answer}
        </p>
      </motion.div>
    </div>
  );
};

export const FAQ = () => {
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen bg-brand-cream">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <header className="mb-12 md:mb-16 text-center">
          <h1 className="text-3xl md:text-7xl font-serif mb-4 md:mb-6 italic leading-tight">Questions & Answers</h1>
          <p className="text-brand-black/70 uppercase tracking-widest text-[9px] md:text-[10px] font-bold">The Fine Print of the Hive</p>
        </header>

        <div className="bg-brand-cream-dark/50 rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 shadow-sm border border-brand-black/10">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};
