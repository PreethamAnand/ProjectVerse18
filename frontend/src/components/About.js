import React, { useEffect, useRef } from 'react';
import './About.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      }
    );

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1,
        },
      }
    );
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="about-container">
        <h2 ref={titleRef} className="about-title">About ProjectVerse</h2>
        <div ref={contentRef} className="about-content">
          <p className="about-text">
            ProjectVerse is pioneering the future of intelligent automation. We combine cutting-edge AI technology with intuitive platforms to deliver solutions that don't just meet today's challenges—they anticipate tomorrow's opportunities.
          </p>
          <p className="about-text">
            Our mission is to empower businesses with next-generation tools that transform complex workflows into seamless, automated experiences. From real-time analytics to predictive scaling, we're building the infrastructure for the AI-first era.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">70%</div>
              <div className="stat-label">Faster Deployment</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.99%</div>
              <div className="stat-label">Uptime Reliability</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3x</div>
              <div className="stat-label">Productivity Boost</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;