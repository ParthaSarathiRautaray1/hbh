import { useState } from 'react';
import { Seo } from '@/components/Seo';
import { SmoothScroll } from '@/providers/SmoothScroll';
import { Loader } from '@/components/layout/Loader';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import { ScanFab } from '@/components/order/ScanFab';

import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { SignatureDishes } from '@/components/sections/SignatureDishes';
import { Menu } from '@/components/sections/Menu';
import { TodaysSpecial } from '@/components/sections/TodaysSpecial';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Stats } from '@/components/sections/Stats';
import { Location } from '@/components/sections/Location';
import { Contact } from '@/components/sections/Contact';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Seo />
      <Loader onComplete={() => setLoaded(true)} />

      <SmoothScroll>
        <ScrollProgress />
        <Navbar />

        {/* `noise-overlay` adds the subtle film-grain texture across the page. */}
        <main className="noise-overlay relative">
          <Hero />
          <About />
          <WhyChooseUs />
          <SignatureDishes />
          <Menu />
          <TodaysSpecial />
          <Gallery />
          <Testimonials />
          <Stats />
          <Location />
          <Contact />
        </main>

        <Footer />
        <WhatsAppFab />
        <ScanFab />
      </SmoothScroll>

      {/* Skip link target announced once the loader clears (a11y nicety). */}
      <span className="sr-only" aria-live="polite">
        {loaded ? 'Page loaded' : ''}
      </span>
    </>
  );
}
