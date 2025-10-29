import React from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import TechStack from './TechStack';
import AIAction from './AIAction';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <Hero />
      <About />
      <TechStack />
      <AIAction />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;