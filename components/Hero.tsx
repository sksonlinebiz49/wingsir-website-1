'use client';

import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, PlaneTakeoff, ShieldCheck, Globe } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#020817]">
      {/* Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#020817_100%)]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">Premium Global Education Partners</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.1] tracking-tight mb-6">
            Find Every Solution,<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              Applications to Accommodations.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            WINGSIR-ABROAD LLP is a Delhi-headquartered overseas education and visa support firm. We help students study in the USA, Canada, UK, Australia, and Europe with trusted counseling, visa guidance, and global admission support.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-amber-400 text-slate-900 font-semibold hover:bg-amber-300 transition-colors flex items-center justify-center gap-2 group">
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white font-semibold hover:bg-white/10 transition-colors">
              Free Counselling
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border border-white/10 text-white font-semibold hover:bg-white/5 transition-colors">
              Book Visa Consultation
            </button>
          </div>
        </motion.div>

        {/* Floating Glass Cards */}
        <div className="mt-20 w-fit grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl">
          {[
            { icon: GraduationCap, text: 'USA Admissions', color: 'from-blue-500/20' },
            { icon: ShieldCheck, text: 'Canada Study Visa', color: 'from-red-500/20' },
            { icon: PlaneTakeoff, text: 'UK Universities', color: 'from-indigo-500/20' },
            { icon: Globe, text: 'Australia PR Pathways', color: 'from-emerald-500/20' },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 + 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`flex flex-col items-center gap-3 p-6 rounded-2xl bg-gradient-to-br ${card.color} to-transparent border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden relative group`}
            >
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <card.icon className="w-8 h-8 text-amber-400 mb-2" />
              <span className="text-sm font-medium text-slate-200 text-center">{card.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
