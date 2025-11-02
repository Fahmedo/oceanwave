'use client';
import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import About from '@/components/about';
import Services from '@/components/services';
import Stats from '@/components/stats';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import ConcludedWorks from '@/components/concludedWorks';

export default function Home() {
  return (
    <main className="bg-background text-foreground overflow-hidden">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Stats />
      <ConcludedWorks />
      <Contact />
      <Footer />
    </main>
  );
}
