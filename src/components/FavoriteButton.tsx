"use client";

import { Heart } from 'lucide-react';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

export function FavoriteButton({ movieId, className }: { movieId: string, className?: string }) {
    const { isFavorite, toggleFavorite, isLoaded } = useFavorites();
    
    if (!isLoaded) {
        return <Skeleton className={cn("h-10 w-10 rounded-full", className)} />;
    }
    
    const favorite = isFavorite(movieId);

    return (
        <Button
            variant="ghost"
            size="icon"
            className={cn("rounded-full hover:bg-accent/20", className)}
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(movieId);
            }}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        >
            <Heart className={cn(
                "h-6 w-6 transition-all duration-300", 
                favorite 
                ? "fill-accent text-accent" 
                : "text-foreground/80 hover:text-accent"
            )} />
        </Button>
    );
}
