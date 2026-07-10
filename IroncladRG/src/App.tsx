import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Governance from './components/Governance';
import Industries from './components/Industries';
import WhyChoose from './components/WhyChoose';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Governance />
      <Industries />
      <WhyChoose />
      <Contact />
      <Footer />
    </div>
  );
}
