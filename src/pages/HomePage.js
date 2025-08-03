import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_BRANDS } from '../graphql/queries';
import smoothImage from '../assets/category-2.png';
import easyImage from '../assets/group.png';
import swiftImage from '../assets/empty-wallet-tick.png';
import appStore from '../assets/Mobile app store badge.png';
import googlePlay from '../assets/Mobile app store badge (1).png';
import guitars from '../assets/Group 5207.png';

const HomePage = () => {
  const { loading, error, data } = useQuery(GET_BRANDS);
  const navigate = useNavigate();

  const features = [
    {
      icon: <img src={smoothImage} alt="Smooth Browsing" />,
      title: 'SMOOTH BROWSING',
      description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.'
    },
    {
      icon: <img src={easyImage} alt="Easy Delivery" />,
      title: 'EASY DELIVERY',
      description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.'
    },
    {
      icon: <img src={swiftImage} alt="Swift Payments" />,
      title: 'SWIFT PAYMENTS',
      description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.'
    }
  ];

  const handleBrandClick = (brandId) => {
    navigate(`/brand/${brandId}`);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '1.2rem',
        color: '#666'
      }}>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '1.2rem',
        color: '#e74c3c'
      }}>
        Error loading data
      </div>
    );
  }

  return (
    <div>
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Browse top quality<br />
              <span className="highlight">Guitars online</span>
            </h1>
            <p>
              Explore 50k+ latest collections of branded guitars online with VibeStrings.
            </p>
          </div>
        </div>
      </section>

      <section className="brands-section">
        <h2>
          Featuring the <span className="highlight">Best Brands</span>
        </h2>
        <p>
          Select your preferred brand and explore our exquisite collection.
        </p>
        <div className="brands-grid">
          {data.findAllBrands.map((brand) => (
            <div 
              key={brand.id} 
              className="brand-logo"
              onClick={() => handleBrandClick(brand.id)}
            >
              {brand.image ? (
                <img src={brand.image} alt={brand.name} />
              ) : (
                <div className="brand-logo-text">
                  {brand.name}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="features-section">
        <div className="features-content">
          <h2>
            Why try <span className="highlight">VibeStrings?</span>
          </h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="app-section">
        <div className="app-content">
          <div className="app-text">
            <h2>
              Browse and buy your<br />
              <span className="highlight">favorite guitars with</span><br />
              VibeStrings.
            </h2>
            <div className="app-buttons">
              <img src={googlePlay} alt="GET IT ON Google Play" style={{ height: '50px', cursor: 'pointer' }} />
              <img src={appStore} alt="Download on the App Store" style={{ height: '50px', cursor: 'pointer' }} />
            </div>
          </div>
          <div className="app-image">
            <img src={guitars} alt="Guitar 1" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage; 