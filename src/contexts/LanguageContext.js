import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const translations = {
    en: {
      title: 'Online Guitar Shop',
      brands: 'Guitar Brands',
      models: 'Guitar Models',
      search: 'Search models...',
      filter: 'Filter by type',
      allTypes: 'All Types',
      electric: 'Electric',
      acoustic: 'Acoustic',
      bass: 'Bass',
      classical: 'Classical',
      specs: 'Specifications',
      musicians: 'Musicians',
      back: 'Back',
      loadMore: 'Load More',
      loading: 'Loading...',
      error: 'Error loading data',
      noResults: 'No results found',
      musiciansUsing: 'Musicians using this guitar:',
      showMore: 'Show more musicians',
      footer: '© 2024 Online Guitar Shop. All rights reserved.',
      english: 'English',
      macedonian: 'Macedonian',
      albanian: 'Albanian'
    },
    mk: {
      title: 'Онлајн Гитарска Продавница',
      brands: 'Брендови Гитари',
      models: 'Модели Гитари',
      search: 'Пребарај модели...',
      filter: 'Филтрирај по тип',
      allTypes: 'Сите Типови',
      electric: 'Електрична',
      acoustic: 'Акустична',
      bass: 'Бас',
      classical: 'Класична',
      specs: 'Спецификации',
      musicians: 'Музичари',
      back: 'Назад',
      loadMore: 'Вчитај повеќе',
      loading: 'Се вчитува...',
      error: 'Грешка при вчитување на податоци',
      noResults: 'Не се пронајдени резултати',
      musiciansUsing: 'Музичари кои ја користат оваа гитара:',
      showMore: 'Прикажи повеќе музичари',
      footer: '© 2024 Онлајн Гитарска Продавница. Сите права задржани.',
      english: 'English',
      macedonian: 'Македонски',
      albanian: 'Shqip'
    },
    sq: {
      title: 'Dyqan Online i Guitarëve',
      brands: 'Markat e Guitarëve',
      models: 'Modelet e Guitarëve',
      search: 'Kërko modele...',
      filter: 'Filtro sipas llojit',
      allTypes: 'Të Gjitha Llojet',
      electric: 'Elektrike',
      acoustic: 'Akustike',
      bass: 'Bass',
      classical: 'Klasike',
      specs: 'Specifikimet',
      musicians: 'Muzikantët',
      back: 'Kthehu',
      loadMore: 'Ngarko më shumë',
      loading: 'Duke ngarkuar...',
      error: 'Gabim gjatë ngarkimit të të dhënave',
      noResults: 'Nuk u gjetën rezultate',
      musiciansUsing: 'Muzikantët që përdorin këtë gitarë:',
      showMore: 'Shfaq më shumë muzikantë',
      footer: '© 2024 Dyqan Online i Guitarëve. Të gjitha të drejtat e rezervuara.',
      english: 'English',
      macedonian: 'Македонски',
      albanian: 'Shqip'
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}; 