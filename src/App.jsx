import React, { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import PracticeAreas from './components/PracticeAreas';
import Portfolio from './components/Portfolio';
import InternationalClients from './components/InternationalClients';
import LegalUpdatesSection from './components/LegalUpdatesSection';
import LegalUpdatesBanner from './components/LegalUpdatesBanner';
import Footer from './components/Footer';
import ContactFloating from './components/ContactFloating';
import ContactModal from './components/ContactModal';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-clip selection:bg-amber-100 selection:text-amber-900">
      <Nav onContactClick={openContact} />
      <main>
        <Hero />
        <About />
        <Services />
        <PracticeAreas />
        <Portfolio />
        <InternationalClients />
        <LegalUpdatesSection />
      </main>

      <Footer onContactClick={openContact} />
      <LegalUpdatesBanner />
      <ContactFloating />
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
}

export default App;
