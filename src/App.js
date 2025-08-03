import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BrandsPage from './pages/BrandsPage';
import ModelsPage from './pages/ModelsPage';
import GuitarDetailsPage from './pages/GuitarDetailsPage';

function AppContent() {
  return (
    <div className="App" style={{ position: 'relative' }}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/brand/:brandId" element={<ModelsPage />} />
          <Route path="/guitar/:brandId/:modelId" element={<GuitarDetailsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App; 