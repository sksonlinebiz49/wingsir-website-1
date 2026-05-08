'use client';

import { Globe, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#01040a] border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-amber-500/10 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-tr from-amber-400 to-amber-200 p-2 rounded-xl text-slate-900 shadow-[0_0_20px_rgba(251,191,36,0.3)]">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold tracking-tight text-white leading-tight">
                  WINGSIR-ABROAD
                </h2>
                <span className="text-[10px] tracking-[0.2em] text-amber-400 uppercase font-medium">
                  Education & Visa M.
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xs">
              Delhi-headquartered overseas education and visa support firm. Expert counselling for your global dreams.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-white/10 transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-white/10 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-white/10 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-white/10 transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-medium mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Services', 'Destinations', 'Our Team', 'Success Stories', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 text-sm font-light hover:text-amber-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-serif font-medium mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['University Selection', 'Admission Assistance', 'Scholarship Guidance', 'Visa Processing', 'Immigration Support'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 text-sm font-light hover:text-amber-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-white font-serif font-medium mb-6">Head Office</h4>
            <address className="not-italic space-y-4 text-slate-400 text-sm font-light">
              <p>Delhi, India</p>
              <p>Branches: Faridabad & Agra</p>
              <p className="pt-2">contact@wingsir-abroad.com</p>
              <p>+91 76-77-78-79-16</p>
              <p>+91 99999-4444</p>
            </address>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-light">
            &copy; {new Date().getFullYear()} WINGSIR-ABROAD LLP. All rights reserved.
          </p>
          <p className="font-serif text-slate-400 italic text-sm">
            "Designed for Global Dreams"
          </p>
        </div>
      </div>
    </footer>
  );
}
