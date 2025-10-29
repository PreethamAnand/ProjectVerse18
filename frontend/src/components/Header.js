import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo-container">
          <img 
            src="https://customer-assets.emergentagent.com/job_5b13070a-11cb-442e-9cb6-b18675866c1f/artifacts/6sfsmzoo_LOGO.jpg" 
            alt="ProjectVerse" 
            className="logo"
          />
        </div>

        <nav className="desktop-nav">
          <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
          <button onClick={() => scrollToSection('tech')} className="nav-link">Technology</button>
          <button onClick={() => scrollToSection('ai-action')} className="nav-link">AI in Action</button>
          <button onClick={() => scrollToSection('testimonials')} className="nav-link">Testimonials</button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary">Get Started</button>
        </nav>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav">
          <button onClick={() => scrollToSection('about')} className="mobile-nav-link">About</button>
          <button onClick={() => scrollToSection('tech')} className="mobile-nav-link">Technology</button>
          <button onClick={() => scrollToSection('ai-action')} className="mobile-nav-link">AI in Action</button>
          <button onClick={() => scrollToSection('testimonials')} className="mobile-nav-link">Testimonials</button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary">Get Started</button>
        </div>
      )}
    </header>
  );
};

export default Header;