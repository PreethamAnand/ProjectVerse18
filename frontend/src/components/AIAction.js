import React, { useEffect, useRef } from 'react';
import { Sparkles, Zap, Target } from 'lucide-react';
import { features } from '../mock';
import './AIAction.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap = [
  Sparkles,
  Zap,
  Target
];

const AIAction = () => {
  const sectionRef = useRef(null);
  const featuresRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      featuresRef.current,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.3,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 30%',
        },
      }
    );
  }, []);

  return (
    <section id="ai-action" className="ai-action-section" ref={sectionRef}>
      <div className="ai-action-container">
        <div className="ai-action-content">
          <h2 className="ai-action-title">AI in Action</h2>
          <p className="ai-action-description">
            See how ProjectVerse's intelligent automation transforms complex challenges into elegant solutions. Our AI doesn't just process data—it learns, adapts, and evolves with your business.
          </p>

          <div className="features-list">
            {features.map((feature, index) => {
              const IconComponent = iconMap[index];
              return (
                <div
                  key={feature.id}
                  className="feature-item"
                  ref={(el) => (featuresRef.current[index] = el)}
                >
                  <div className="feature-icon-wrapper">
                    <IconComponent className="feature-icon" size={28} />
                  </div>
                  <div className="feature-content">
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ai-action-visual">
          <div className="ai-cube">
            <div className="cube-face cube-front"></div>
            <div className="cube-face cube-back"></div>
            <div className="cube-face cube-right"></div>
            <div className="cube-face cube-left"></div>
            <div className="cube-face cube-top"></div>
            <div className="cube-face cube-bottom"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAction;