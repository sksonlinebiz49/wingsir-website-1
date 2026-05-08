'use client';

import { motion } from 'motion/react';
import { Phone, Mail, Send, MapPin, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-[#020817]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Start Your Journey.</h2>
            <p className="text-slate-400 text-lg font-light mb-12 max-w-md">Connect with our expert counsellors and legal advisors to take your first step towards global education.</p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Call Us</h4>
                  <p className="text-slate-400 font-light">76-77-78-79-16 / 76-77-78-79-36</p>
                  <p className="text-slate-400 font-light">99999-4444 / 9999943555</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email Us</h4>
                  <p className="text-slate-400 font-light">contact@wingsir-abroad.com</p>
                  <p className="text-slate-400 font-light">info@wingsir-abroad.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Our Offices</h4>
                  <p className="text-slate-400 font-light">Delhi Head Office</p>
                  <p className="text-slate-400 font-light">Faridabad Branch | Agra Branch</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-green-600 hover:bg-green-500 text-white font-medium transition-colors">
                <MessageSquare className="w-5 h-5" />
                WhatsApp Us
              </button>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl"
          >
            <h3 className="text-2xl font-serif font-medium text-white mb-6">Book a Consultation</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">First Name</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Last Name</label>
                  <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Email Address</label>
                <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Phone Number</label>
                <input type="tel" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors" placeholder="+91 " />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Select Destination</label>
                <select className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400 transition-colors appearance-none">
                  <option className="bg-[#0f172a]">USA</option>
                  <option className="bg-[#0f172a]">Canada</option>
                  <option className="bg-[#0f172a]">UK</option>
                  <option className="bg-[#0f172a]">Australia</option>
                  <option className="bg-[#0f172a]">Europe</option>
                </select>
              </div>

              <button className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-semibold py-4 flex items-center justify-center gap-2 transition-colors">
                Submit Enquiry <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
