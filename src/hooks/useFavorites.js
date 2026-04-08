import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => 
    JSON.parse(localStorage.getItem('fav_items') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('fav_items', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (item) => {
    setFavorites(prev => 
      prev.find(f => f.id === item.id) 
        ? prev.filter(f => f.id !== item.id) 
        : [...prev, item]
    );
  };

  return { favorites, toggleFavorite, isFav: (id) => favorites.some(f => f.id === id) };
};
