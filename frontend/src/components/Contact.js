import React, { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import './Contact.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const sectionRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      formRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top 40%',
        },
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast.success(`Thank you, ${formData.name}! We'll be in touch soon.`);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="contact-container">
        <div className="contact-content">
          <h2 className="contact-title">Let's Build the Future Together</h2>
          <p className="contact-description">
            Ready to transform your business with AI-powered automation? Get in touch with our team and discover how ProjectVerse can accelerate your innovation.
          </p>
          <div className="contact-info">
            <div className="info-item">
              <div className="info-label">Email</div>
              <div className="info-value">hello@projectverse.ai</div>
            </div>
            <div className="info-item">
              <div className="info-label">Phone</div>
              <div className="info-value">+1 (555) 123-4567</div>
            </div>
            <div className="info-item">
              <div className="info-label">Location</div>
              <div className="info-value">San Francisco, CA</div>
            </div>
          </div>
        </div>

        <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="company" className="form-label">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="form-submit">
            Send Message
            <Send size={20} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;