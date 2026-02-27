import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Research from './components/Research/Research';
import Publications from './components/Publications/Publications';
import Teaching from './components/Teaching/Teaching';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './styles/globals.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Research />
        <div className="section-divider" />
        <Publications />
        <div className="section-divider" />
        <Teaching />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
