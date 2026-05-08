'use client';

import { motion } from 'motion/react';
import { CheckCircle2, TrendingUp, Users, Award } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  const stats = [
    { value: '1000+', label: 'Students Guided', icon: Users },
    { value: '500+', label: 'Visa Successes', icon: TrendingUp },
    { value: 'Global', label: 'University Network', icon: Award },
    { value: 'Trusted', label: 'International Support', icon: CheckCircle2 },
  ];

  return (
    <section id="about" className="py-24 relative z-10 bg-[#020817]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 leading-tight">
                Ethical Guidance.<br/>
                <span className="text-amber-400">Legal-Strength Support.</span>
              </h2>
              <p className="text-slate-400 text-lg font-light leading-relaxed mb-4">
                WINGSIR-ABROAD LLP has its head office in Delhi with branches in Faridabad and Agra, providing easy access to expert study abroad counselling across NCR. Our counsellors are UK agent and counsellor training certificate awardees, ensuring ethical and professional guidance for every student.
              </p>
              <p className="text-slate-400 text-lg font-light leading-relaxed mb-4">
                Backed by a Toronto-based attorney firm, we provide legal-strength support for Canadian study permits and immigration procedures. Through ApplyBoard, KC Overseas Education, Adventus.io, and StudyReach.com, students gain access to thousands of international programs.
              </p>
              <p className="text-slate-400 text-lg font-light leading-relaxed">
                Our team combines Canadian and Indian attorneys, experienced educationists, IT professionals, and social workers dedicated to your success.
              </p>
            </div>
          </motion.div>

          {/* Right Image/Stats Block */}
          <div className="relative">
             {/* Decorative Background for Image */}
             <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 to-blue-500/20 rounded-[2rem] blur-2xl" />
             
             <div className="relative">
                <div className="relative h-[400px] w-full rounded-3xl overflow-hidden border border-white/10">
                  <Image 
                    src="https://picsum.photos/seed/office/800/600"
                    alt="Our Office"
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>

                <div className="absolute -bottom-12 -left-8 -right-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-[#0f172a]/90 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-xl group hover:border-amber-400/50 transition-colors"
                    >
                      <stat.icon className="w-6 h-6 text-amber-400 mb-3 group-hover:scale-110 transition-transform" />
                      <h4 className="text-xl md:text-2xl font-serif font-bold text-white mb-1">{stat.value}</h4>
                      <p className="text-xs text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
