'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const destinations = [
  { name: 'USA', image: 'usa', flag: '🇺🇸', desc: 'Ivy League & tech hubs', color: 'from-blue-600/80' },
  { name: 'Canada', image: 'canada', flag: '🇨🇦', desc: 'World-class PR pathways', color: 'from-red-600/80' },
  { name: 'United Kingdom', image: 'uk', flag: '🇬🇧', desc: 'Russell Group excellence', color: 'from-indigo-600/80' },
  { name: 'Australia', image: 'australia', flag: '🇦🇺', desc: 'High standard of living', color: 'from-amber-600/80' },
  { name: 'Germany', image: 'germany', flag: '🇩🇪', desc: 'Engineering & innovation', color: 'from-zinc-600/80' },
  { name: 'France', image: 'france', flag: '🇫🇷', desc: 'Business & arts', color: 'from-blue-400/80' },
  { name: 'Europe', image: 'europe', flag: '🇪🇺', desc: 'Diverse study programs', color: 'from-blue-800/80' },
];

export default function Countries() {
  return (
    <section id="countries" className="py-24 relative bg-[#01040a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Global Destinations</h2>
            <p className="text-slate-400 text-lg font-light">Explore top-tier universities and rewarding career pathways across the world's leading educational hubs.</p>
          </div>
          <button className="flex items-center gap-2 text-amber-400 font-medium hover:text-amber-300 transition-colors uppercase tracking-wider text-sm">
            View All Countries <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl aspect-[3/4] cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2 aspect-auto' : ''}`}
            >
              <Image
                src={`https://picsum.photos/seed/${dest.image}/800/1000`}
                alt={dest.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              <div className={`absolute inset-0 bg-gradient-to-t ${dest.color} to-transparent mix-blend-multiply opacity-80`} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01040a] via-[#01040a]/40 to-transparent opacity-90" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full w-12 h-12 flex items-center justify-center text-2xl mb-4 group-hover:-translate-y-2 transition-transform duration-300">
                  {dest.flag}
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2 group-hover:-translate-y-2 transition-transform duration-300 delay-75">{dest.name}</h3>
                <p className="text-slate-300 font-light mb-6 opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 delay-100">{dest.desc}</p>
                
                <div className="relative h-10 overflow-hidden">
                  <span className="absolute inset-0 flex items-center gap-2 text-sm font-medium text-amber-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 delay-150">
                    Explore Programs <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
