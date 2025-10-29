import React, { useEffect, useRef } from 'react';
import { Brain, Network, Cpu, Cloud, Activity, Shield } from 'lucide-react';
import { techStack } from '../mock';
import './TechStack.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  brain: Brain,
  network: Network,
  cpu: Cpu,
  cloud: Cloud,
  activity: Activity,
  shield: Shield,
};

const TechStack = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 60, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 30%',
        },
      }
    );
  }, []);

  return (
    <section id="tech" className="tech-section" ref={sectionRef}>
      <div className="tech-container">
        <h2 className="tech-title">Our Technology Stack</h2>
        <p className="tech-subtitle">
          Powered by the most advanced AI and cloud infrastructure on the planet
        </p>

        <div className="tech-grid">
          {techStack.map((tech, index) => {
            const IconComponent = iconMap[tech.icon];
            return (
              <div
                key={tech.id}
                className="tech-card"
                ref={(el) => (cardsRef.current[index] = el)}
              >
                <div className="tech-icon-wrapper">
                  <IconComponent className="tech-icon" size={40} />
                </div>
                <h3 className="tech-card-title">{tech.title}</h3>
                <p className="tech-card-description">{tech.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;