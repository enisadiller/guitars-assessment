import React, { useState, useMemo } from 'react';
import { useQuery } from '@apollo/client';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { GET_MODELS, GET_BRAND } from '../graphql/queries';
import guitar1 from '../assets/guitar s1.png';
import guitar2 from '../assets/guitar s1 (1).png';
import guitar3 from '../assets/guitar s3.png';

const ModelsPage = () => {
  const { brandId } = useParams();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const { loading: modelsLoading, error: modelsError, data: modelsData } = useQuery(GET_MODELS, {
    variables: { brandId },
  });

  const { loading: brandLoading, error: brandError, data: brandData } = useQuery(GET_BRAND, {
    variables: { brandId },
  });

  const guitarImages = [guitar1, guitar2, guitar3];

  const brand = brandData?.findBrand;
  const currentModelsData = modelsData?.findBrandModels || [];

  const itemsPerPage = 6;
  const totalPages = Math.ceil((currentModelsData?.length || 0) / itemsPerPage);

  const filteredModels = useMemo(() => {
    if (!currentModelsData) return [];
    return currentModelsData.filter(model => {
      const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === '' || model.type?.toLowerCase() === selectedType.toLowerCase();
      return matchesSearch && matchesType;
    });
  }, [currentModelsData, searchTerm, selectedType]);

  const currentModels = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredModels.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredModels, currentPage]);

  const handleModelClick = (modelId) => {
    navigate(`/guitar/${brandId}/${modelId}`);
  };

  const guitarTypes = [
    { value: 'electric', label: 'Electric' },
    { value: 'acoustic', label: 'Acoustic' },
    { value: 'bass', label: 'Bass' },
    { value: 'classical', label: 'Classical' }
  ];

  if (modelsLoading || brandLoading) {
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

  if (modelsError || brandError) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '1.2rem',
        color: '#e74c3c',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div>Error loading data</div>
        <div style={{ fontSize: '0.9rem', color: '#666' }}>
          {modelsError?.message && <div>Models: {modelsError.message}</div>}
          {brandError?.message && <div>Brand: {brandError.message}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="models-page">
      <div className="back-to-home">
        <Link to="/" className="back-link">
          ← Back To Home
        </Link>
      </div>

      <div className="models-hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Play like a <span className="highlight">Rock star</span>
            </h1>
            <p>
              With a legacy dating back to the 1950s, {brand?.name || 'Ibanez'} blends expert craftsmanship with cutting-edge innovation to deliver guitars that inspire creativity and elevate your performance. Trusted by top artists worldwide, {brand?.name || 'Ibanez'} guitars are built to play fast, sound bold, and stand out on any stage. Ask ChatGPT.
            </p>
          </div>
        </div>
      </div>

      <div className="models-content">
        <h2>
          Check out the <span className="highlight">Selection</span>
        </h2>

        <div className="search-filter-container">
          <div className="filter-section">
            <div className="filter-icon">🔍</div>
            <select 
              className="filter-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="">Filter by type</option>
              {guitarTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <span className="filter-arrow">▼</span>
          </div>
          <div className="search-section">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="models-grid">
          {currentModels.map((model, index) => (
            <div
              key={model.id}
              className="model-card"
              onClick={() => handleModelClick(model.id)}
            >
              <div className="model-image">
                {model.image ? (
                  <img src={model.image} alt={model.name} />
                ) : (
                  <img src={guitarImages[index % guitarImages.length]} alt={model.name} />
                )}
              </div>
              <div className="model-info">
                <h3>{model.name}</h3>
                <p className="model-price">${model.price ? (model.price / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '999.00'}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination-container">
          <div className="pagination-info">
            SHOWING {currentModels.length} RESULTS FROM {filteredModels.length}
          </div>
          <div className="pagination-controls">
            <button 
              className="pagination-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              &lt;
            </button>
            {Array.from({ length: Math.min(8, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              if (pageNum === 1 || pageNum === totalPages || (pageNum >= currentPage - 2 && pageNum <= currentPage + 2)) {
                return (
                  <button
                    key={pageNum}
                    className={`pagination-btn ${pageNum === currentPage ? 'active' : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              } else if (pageNum === currentPage - 3 || pageNum === currentPage + 3) {
                return <span key={pageNum} className="pagination-dots">...</span>;
              }
              return null;
            })}
            <button 
              className="pagination-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelsPage; 