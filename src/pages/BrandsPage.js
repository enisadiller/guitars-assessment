import React from 'react';
import { useQuery } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { GET_BRANDS } from '../graphql/queries';
import { useLanguage } from '../contexts/LanguageContext';

const BrandsPage = () => {
  const { loading, error, data } = useQuery(GET_BRANDS);
  const navigate = useNavigate();
  const { t } = useLanguage();

  if (loading) {
    return <div className="loading">{t('loading')}</div>;
  }

  if (error) {
    return <div className="error">{t('error')}</div>;
  }

  const handleBrandClick = (brandId) => {
    navigate(`/brand/${brandId}`);
  };

  return (
    <div>
      <h2>{t('brands')}</h2>
      <div className="brands-grid">
        {data.findAllBrands.map((brand) => (
          <div
            key={brand.id}
            className="brand-card"
            onClick={() => handleBrandClick(brand.id)}
          >
            {brand.image && (
              <img 
                src={brand.image} 
                alt={brand.name} 
                style={{ 
                  maxWidth: '200px', 
                  maxHeight: '100px', 
                  objectFit: 'contain',
                  marginBottom: '1rem'
                }} 
              />
            )}
            <h3>{brand.name}</h3>
            <p>Origin: {brand.origin}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandsPage; 