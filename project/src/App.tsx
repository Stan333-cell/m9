import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  const SectionDivider = () => (
    <div className="relative w-full h-px">
      <div className="absolute left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );

  return (
    <div className="bg-black">
      <Navigation />
      <Hero />
      <HowItWorks />
      <SectionDivider />
      <Services />
      <SectionDivider />
      <BeforeAfter />
      <SectionDivider />
      <WhyChooseUs />
      <SectionDivider />
      <Pricing />
      <SectionDivider />
      <Testimonials />
      <SectionDivider />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
