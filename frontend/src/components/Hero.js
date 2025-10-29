import React, { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { ArrowRight } from 'lucide-react';
import './Hero.css';
import { gsap } from 'gsap';

const Hero = () => {
  const headlineRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    timeline
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 50, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' }
      )
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
        '-=0.4'
      );
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <h1 ref={headlineRef} className="hero-headline">
            The Future of <span className="gradient-text">AI Automation</span> Starts Here
          </h1>
          <p ref={taglineRef} className="hero-tagline">
            ProjectVerse delivers intelligent automation, innovation platforms, and next-gen web products that transform how you build, scale, and innovate.
          </p>
          <button ref={ctaRef} onClick={scrollToContact} className="hero-cta">
            Get Started
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="hero-spline">
          <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
        </div>
      </div>

      <div className="hero-gradient-overlay"></div>
    </section>
  );
};

export default Hero;