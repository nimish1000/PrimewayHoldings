import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CTA.css';

const CTA: React.FC = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Grow Your Wealth?</h2>
          <p>
            Join hundreds of satisfied clients who have transformed their financial future with PrimeWayHoldings
          </p>
          <Link to="/contact" className="btn btn-primary btn-large">
            Start Your Journey Today
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
