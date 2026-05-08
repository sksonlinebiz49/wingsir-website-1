'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const partners = [
  'ApplyBoard',
  'KC Overseas Education',
  'Adventus.io',
  'StudyReach.com',
  'British Council',
  'IDP Education',
  'Pearson PTE'
];

export default function Partners() {
  return (
    <section className="py-16 border-y border-white/5 bg-[#01030a] overflow-hidden">
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Global University Partners & Affiliations</p>
      </div>
      
      <div className="relative w-full overflow-hidden flex">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#01030a] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#01030a] to-transparent z-10" />
        
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
          className="flex items-center gap-16 whitespace-nowrap px-8"
        >
          {/* Double array for infinite marquee effect */}
          {[...partners, ...partners].map((partner, i) => (
            <div
              key={i}
              className="group flex flex-col items-center justify-center p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-lg min-w-[200px] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span className="font-serif text-xl font-medium text-slate-300 group-hover:text-amber-400 transition-colors">
                {partner}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
