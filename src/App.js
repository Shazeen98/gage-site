
import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout
import Header from './components/Header';
import Footer from './components/Footer';

// Sections
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Stats from './components/Stats';
import ServicesOverview from './components/ServicesOverview';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import BlogPreview from './components/BlogPreview';
import Certifications from './components/Certifications';

// Pages
import AboutUs from './components/pages/AboutUs';
import GageSecurity from './components/pages/GageSecurity';
import GageFireSafety from './components/pages/GageFireSafety';
import GageTraining from './components/pages/GageTraining';
import Careers from './components/pages/Careers';
import NewsBlog from './components/pages/NewsBlog';
import ContactUs from './components/pages/ContactUs';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <TrustedBy />
              <Stats />
              <ServicesOverview />
              <HowItWorks />
              <Testimonials />
              <BlogPreview />
              <Certifications />
            </>
          } />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/gage-security" element={<GageSecurity />} />
          <Route path="/gage-fire-safety" element={<GageFireSafety />} />
          <Route path="/gage-training" element={<GageTraining />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/news-and-blog" element={<NewsBlog />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}