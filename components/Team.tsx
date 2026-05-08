'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const team = [
  { name: 'R.K. SHARMA', role: 'Managing Director', desc: 'A highly respected academician and administrator guiding all departments with wisdom toward student success.' },
  { name: 'B.S. KASTOORIYA', role: 'Legal Head India', desc: 'A senior advocate and legal expert guiding students and families with trusted legal assistance.' },
  { name: 'S.K. SHARMA', role: 'Founder', desc: 'Visionary founder committed to creating accessible international education opportunities through ethical counselling.' },
  { name: 'MRS. ABHA SHARMA', role: 'CEO', desc: 'Inspiring leader managing operations, student success initiatives, and international coordination.' },
  { name: 'MRS. SUREKHA BANGIA', role: 'Head Counsellor UK', desc: 'UK-certified expert helping students choose the right universities and courses.' },
  { name: 'VAISHALI SHARMA', role: 'Legal Advisor International', desc: 'Providing international legal and immigration guidance for students worldwide.' },
  { name: 'SARTHAK SHARMA', role: 'Head Global Career Pathways', desc: 'Helping students identify future-ready global career opportunities and strategies.' },
];

export default function Team() {
  return (
    <section id="team" className="py-24 relative bg-[#020817] overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Leadership & Expert Team</h2>
          <p className="text-slate-400 text-lg font-light">Guided by an accomplished group of visionaries, legal experts, and educationists.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Circular Avatar */}
              <div className="relative w-48 h-48 mb-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 animate-spin-slow opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />
                <div className="absolute inset-1 rounded-full border border-white/20 bg-[#0f172a] p-2 z-10 shadow-2xl transition-transform duration-500 group-hover:scale-105">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={`https://picsum.photos/seed/${member.name.replace(/\s/g, '')}/400/400`}
                      alt={member.name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Laminated Glass Description Box */}
              <div className="w-full relative z-20 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] group-hover:bg-white/10 transition-colors duration-300">
                <div className="absolute -inset-px bg-gradient-to-b from-white/10 to-transparent rounded-2xl pointer-events-none" />
                <h3 className="font-serif text-lg font-bold text-white tracking-wide mb-1">{member.name}</h3>
                <p className="text-amber-400 text-xs font-medium uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
