import { Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import CaseStudies from './pages/CaseStudies';
import CaseStudy from './pages/CaseStudy';
import Skills from './pages/Skills';
import Resume from './pages/Resume';
import Community from './pages/Community';
import Contact from './pages/Contact';

export default function App() {
  return (
    <>
      <a href="#main-content" className="sr-only">Skip to main content</a>
      <Nav />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/about"      element={<About />} />
        <Route path="/work"       element={<CaseStudies />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/skills"     element={<Skills />} />
        <Route path="/resume"     element={<Resume />} />
        <Route path="/community"  element={<Community />} />
        <Route path="/contact"    element={<Contact />} />
        <Route path="*"           element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
