import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { useParams, Link } from 'react-router-dom';
import { GET_GUITAR_DETAILS } from '../graphql/queries';

const GuitarDetailsPage = () => {
  const { brandId, modelId } = useParams();
  const [activeTab, setActiveTab] = useState('specification');

  const { loading, error, data } = useQuery(GET_GUITAR_DETAILS, {
    variables: { brandId, modelId },
  });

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

  const guitar = data.findUniqueModel;
  const specs = guitar.specs || {};
  const musicians = guitar.musicians || [];

  return (
    <div className="guitar-details-page">
      <div className="guitar-details-header">
        <div className="header-left">
          <Link to={`/brand/${brandId}`} className="back-link">
            ← Back To List
          </Link>
        </div>
      </div>

      <div className="guitar-title-section">
        <h1 className="guitar-title">{guitar.name}</h1>
      </div>

      <div className="guitar-tabs">
        <button
          className={`guitar-tab ${activeTab === 'specification' ? 'active' : ''}`}
          onClick={() => setActiveTab('specification')}
        >
          Specification
        </button>
        <button
          className={`guitar-tab ${activeTab === 'musicians' ? 'active' : ''}`}
          onClick={() => setActiveTab('musicians')}
        >
          Who plays it?
        </button>
      </div>

      <div className="guitar-hero-section">
        <div className="hero-content guitar-hero-content">
          <div className="guitar-hero-text">
            {activeTab === 'specification' && (
              <div className="specification-content">
                <p className="guitar-description">
                  {guitar.description || `The ${guitar.name} represents the pinnacle of modern design, combining cutting-edge technology with timeless playability. This exceptional instrument features a sleek, ergonomic body that fits perfectly against your torso, while the fast-playing neck ensures effortless navigation across the fretboard. Equipped with high-quality pickups that deliver powerful, punchy tones, the ${guitar.name} offers incredible versatility across all musical genres. The onboard electronics provide precise tone shaping, while the high-quality hardware ensures reliable tuning and smooth operation. Available in striking finish options that command attention on any stage.`}
                </p>
                <div className="specs-list">
                  <div className="spec-item">
                    <span className="spec-label">Body Wood:</span>
                    <span className="spec-value">{specs.bodyWood || 'Alder'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Neck Wood:</span>
                    <span className="spec-value">{specs.neckWood || 'Maple'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Fingerboard:</span>
                    <span className="spec-value">{specs.fingerboardWood || 'Rosewood'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Pickups:</span>
                    <span className="spec-value">{specs.pickups || '3x Single-Coil Strat'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Tuners:</span>
                    <span className="spec-value">{specs.tuners || 'Vintage-Style'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Scale Length:</span>
                    <span className="spec-value">{specs.scaleLength || '25.5 inches'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Bridge:</span>
                    <span className="spec-value">{specs.bridge || '6-Saddle Synchronized Tremolo'}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'musicians' && (
              <div className="musicians-content">
                <div className="musicians-grid">
                  {musicians.length > 0 ? (
                    musicians.map((musician, index) => (
                      <div key={index} className="musician-card">
                        <div className="musician-image">
                          <img 
                            src={musician.musicianImage} 
                            alt={musician.name}
                          />
                        </div>
                        <div className="musician-name">{musician.name}</div>
                        {musician.bands && (
                          <div className="musician-bands">{musician.bands.join(', ')}</div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="no-musicians">
                      <p>No musicians found for this guitar.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuitarDetailsPage; 