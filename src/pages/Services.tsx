import React from 'react';
import '../styles/Pages.css';

const ServicesPage: React.FC = () => {
  const detailedServices = [
    {
      id: 'wealth',
      icon: 'fas fa-wallet',
      title: 'Wealth Management',
      description: 'Our comprehensive wealth management services are designed to help you grow, protect, and manage your assets effectively.',
      features: ['Custom investment strategies', 'Portfolio rebalancing', 'Tax optimization', 'Estate planning'],
    },
    {
      id: 'portfolio',
      icon: 'fas fa-chart-pie',
      title: 'Portfolio Advisory',
      description: 'Get expert guidance on building and maintaining a diversified portfolio aligned with your financial goals.',
      features: ['Asset allocation', 'Risk assessment', 'Performance monitoring', 'Quarterly reviews'],
    },
    {
      id: 'investment',
      icon: 'fas fa-briefcase',
      title: 'Investment Planning',
      description: 'Comprehensive planning services to help you achieve your financial objectives with clear milestones.',
      features: ['Goal setting', 'Investment strategy', 'Timeline planning', 'Regular monitoring'],
    },
    {
      id: 'consulting',
      icon: 'fas fa-handshake',
      title: 'Consulting Services',
      description: 'Leverage our expertise for strategic financial decisions and market insights.',
      features: ['Market analysis', 'Investment trends', 'Risk management', 'Opportunity identification'],
    },
    {
      id: 'education',
      icon: 'fas fa-graduation-cap',
      title: 'Financial Education',
      description: 'Empower yourself with financial knowledge through our comprehensive educational programs.',
      features: ['Workshops', 'Webinars', 'One-on-one training', 'Resource library'],
    },
    {
      id: 'risk',
      icon: 'fas fa-shield-alt',
      title: 'Risk Management',
      description: 'Protect your investments with our sophisticated risk assessment and mitigation strategies.',
      features: ['Risk analysis', 'Hedge strategies', 'Insurance planning', 'Crisis management'],
    },
  ];

  return (
    <div className="page services-page">
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive investment and wealth management solutions</p>
        </div>
      </section>

      <section className="detailed-services">
        <div className="container">
          {detailedServices.map((service, index) => (
            <div key={service.id} className={`service-detail ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="service-detail-icon">
                <i className={service.icon}></i>
              </div>
              <div className="service-detail-content">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <div className="features-list">
                  <h4>Key Features:</h4>
                  <ul>
                    {service.features.map((feature, idx) => (
                      <li key={idx}>
                        <i className="fas fa-check-circle"></i> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="service-process">
        <div className="container">
          <div className="section-header">
            <h2>Our Process</h2>
            <p>How we work with you to achieve your financial goals</p>
          </div>
          <div className="process-steps">
            {[
              { step: '1', title: 'Consultation', description: 'We learn about your financial goals and objectives' },
              { step: '2', title: 'Analysis', description: 'We conduct a thorough analysis of your current situation' },
              { step: '3', title: 'Strategy', description: 'We develop a personalized investment strategy' },
              { step: '4', title: 'Implementation', description: 'We implement and manage your investment plans' },
              { step: '5', title: 'Monitoring', description: 'We continuously monitor and optimize your portfolio' },
            ].map((item, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {index < 4 && <div className="step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing">
        <div className="container">
          <div className="section-header">
            <h2>Transparent Pricing</h2>
            <p>Flexible fee structures tailored to your needs</p>
          </div>
          <div className="pricing-grid">
            {[
              { name: 'Starter', min: '$10K', features: ['Basic portfolio setup', 'Quarterly reviews', 'Email support'], color: 'blue' },
              { name: 'Professional', min: '$50K', features: ['Advanced strategies', 'Monthly reviews', 'Priority support', 'Tax optimization'], color: 'cyan', featured: true },
              { name: 'Premium', min: '$250K+', features: ['Full wealth management', 'Weekly updates', '24/7 support', 'Multi-generational planning'], color: 'purple' },
            ].map((plan, index) => (
              <div key={index} className={`pricing-card ${plan.featured ? 'featured' : ''}`} style={{ borderTopColor: `var(--${plan.color}-color)` }}>
                <h3>{plan.name}</h3>
                <div className="pricing-amount">Starting from {plan.min}</div>
                <ul className="pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <i className="fas fa-check"></i> {feature}
                    </li>
                  ))}
                </ul>
                <button className="btn btn-primary">Get Started</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
