import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';
import { FavoriteButton } from './FavoriteButton';
import { Badge } from './ui/badge';
import { Star } from 'lucide-react';

export function MovieCard({ movie }: { movie: Movie }) {
  const placeholder = getPlaceholderImage(movie.posterImageId);

  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 h-full flex flex-col">
        <CardContent className="p-0 relative">
          <div className="absolute top-2 right-2 z-10">
            <FavoriteButton movieId={movie.id} />
          </div>
          <div className="absolute bottom-2 left-2 z-10">
             <Badge variant="secondary" className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500"/>
                {movie.rating.toFixed(1)}
             </Badge>
          </div>
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={`Poster for ${movie.title}`}
              width={400}
              height={600}
              className="object-cover w-full aspect-[2/3] transition-transform duration-300 group-hover:brightness-75"
              data-ai-hint={placeholder.imageHint}
            />
          )}
        </CardContent>
        <CardFooter className="p-4 flex-grow flex flex-col items-start">
          <CardTitle className="text-lg font-headline mb-1 group-hover:text-primary">{movie.title}</CardTitle>
          <Badge variant="outline">{movie.genre}</Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
