'use client';

import { motion } from 'motion/react';
import { BookOpen, MapPin, Search, Landmark, FileText, Stamp, Map, Home, Plane, LineChart } from 'lucide-react';

const services = [
  { title: 'Study Abroad Counselling', icon: BookOpen, desc: 'Expert advice to navigate global education.' },
  { title: 'University Selection', icon: Search, desc: 'Find the perfect fit based on your profile.' },
  { title: 'Admission Assistance', icon: Landmark, desc: 'End-to-end help with university applications.' },
  { title: 'Scholarship Guidance', icon: AwardIcon, desc: 'Identify and apply for financial aid.' },
  { title: 'SOP & Documentation', icon: FileText, desc: 'Craft compelling essays and resumes.' },
  { title: 'Student Visa Assistance', icon: Stamp, desc: 'High success rate visa processing.' },
  { title: 'Canada Immigration Support', icon: Map, desc: 'Legal-strength backing for study permits.' },
  { title: 'Accommodation Assistance', icon: Home, desc: 'Find secure and comfortable housing.' },
  { title: 'Airport Pickup Guidance', icon: Plane, desc: 'Seamless transition upon arrival.' },
  { title: 'Career Pathway Planning', icon: LineChart, desc: 'Long-term strategies for global success.' },
];

function AwardIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 relative bg-[#020817]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6">Our Premium Services</h2>
          <p className="text-slate-400 text-lg font-light">From selecting the right university to landing safely at your destination, we provide comprehensive support at every step.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((srv, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:bg-white/10 transition-colors duration-300 flex flex-col h-full cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 via-amber-400/0 to-amber-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-[1px] bg-gradient-to-br from-amber-400/50 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl blur-sm transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center mb-6 group-hover:border-amber-400/50 transition-colors">
                  <srv.icon className="w-6 h-6 text-slate-300 group-hover:text-amber-400 transition-colors" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white mb-2 group-hover:text-amber-100 transition-colors">{srv.title}</h3>
                <p className="text-sm text-slate-400 font-light group-hover:text-slate-300 transition-colors">{srv.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
