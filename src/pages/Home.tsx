import React from 'react';
import Hero from '../components/Hero';
import Blog from '../components/Blog';
import CTA from '../components/CTA';
import '../styles/Pages.css';

const Home: React.FC = () => {
  return (
    <div className="page home-page">
      <Hero />
      <Blog />
      <CTA />
    </div>
  );
};

export default Home;
