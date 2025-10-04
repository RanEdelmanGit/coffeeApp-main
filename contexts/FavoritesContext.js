import React, { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favoriteItems, setFavoriteItems] = useState([]);

  const addToFavorites = (product) => {
    setFavoriteItems(prevFavorites => {
      // Check if product is already in favorites
      const isAlreadyFavorite = prevFavorites.some(item => item.id === product.id);
      
      if (isAlreadyFavorite) {
        console.log('Product is already in favorites');
        return prevFavorites;
      }
      
      console.log('Adding to favorites:', product.title);
      return [...prevFavorites, product];
    });
  };

  const removeFromFavorites = (productId) => {
    setFavoriteItems(prevFavorites => {
      console.log('Removing from favorites:', productId);
      return prevFavorites.filter(item => item.id !== productId);
    });
  };

  const toggleFavorite = (product) => {
    const isFavorite = favoriteItems.some(item => item.id === product.id);
    
    if (isFavorite) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product);
    }
  };

  const isFavorite = (productId) => {
    return favoriteItems.some(item => item.id === productId);
  };

  const getFavoriteCount = () => {
    return favoriteItems.length;
  };

  const value = {
    favoriteItems,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    getFavoriteCount,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
