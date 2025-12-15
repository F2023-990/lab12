"use client";

import { useFavorites } from '@/contexts/FavoritesContext';
import { movies } from '@/lib/data';
import { MovieCard } from '@/components/MovieCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();
  const favoriteMovies = movies.filter((movie) => favorites.includes(movie.id));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">Your Favorite Movies</h1>
      </div>

      {!isLoaded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
             <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[450px] w-full rounded-xl" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-1/4" />
                </div>
            </div>
          ))}
        </div>
      )}

      {isLoaded && favoriteMovies.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {favoriteMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {isLoaded && favoriteMovies.length === 0 && (
        <div className="text-center py-20 flex flex-col items-center gap-4">
            <Heart className="w-16 h-16 text-muted-foreground/50" />
            <h2 className="text-2xl font-bold">No Favorites Yet</h2>
            <p className="text-muted-foreground max-w-md">
                Click the heart icon on any movie to add it to your favorites. They'll all show up here!
            </p>
        </div>
      )}
    </div>
  );
}
