import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';
import NotFound from './components/not-found';

export default function App() {
  return (
    <Router>
      <div className="font-[Geist] antialiased bg-white text-black min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
