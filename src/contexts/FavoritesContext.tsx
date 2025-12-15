"use client";

import { createContext, useState, useEffect, useCallback, useContext, type ReactNode } from 'react';

const FAVORITES_KEY = 'moodie-movie-favorites';

interface FavoritesContextType {
  favorites: string[];
  toggleFavorite: (movieId: string) => void;
  isFavorite: (movieId: string) => boolean;
  isLoaded: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to load favorites from localStorage", error);
      setFavorites([]);
    }
    setIsLoaded(true);
  }, []);

  const toggleFavorite = useCallback((movieId: string) => {
    setFavorites(prevFavorites => {
      const newFavorites = prevFavorites.includes(movieId)
        ? prevFavorites.filter(id => id !== movieId)
        : [...prevFavorites, movieId];
      
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      } catch (error) {
        console.error("Failed to save favorites to localStorage", error);
      }
      return newFavorites;
    });
  }, []);
  
  const isFavorite = useCallback((movieId: string) => favorites.includes(movieId), [favorites]);

  const value = { favorites, toggleFavorite, isFavorite, isLoaded };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
