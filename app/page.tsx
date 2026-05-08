import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Countries from '@/components/Countries';
import Partners from '@/components/Partners';
import Team from '@/components/Team';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020817] selection:bg-amber-400/30 selection:text-amber-200">
      <Navbar />
      <Hero />
      <Partners />
      <About />
      <Services />
      <Countries />
      <Team />
      <Contact />
      <Footer />
    </main>
  );
}
