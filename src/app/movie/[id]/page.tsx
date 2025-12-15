import { notFound } from 'next/navigation';
import Image from 'next/image';
import { movies } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { FavoriteButton } from '@/components/FavoriteButton';

export default function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = movies.find((m) => m.id === params.id);

  if (!movie) {
    notFound();
  }

  const placeholder = getPlaceholderImage(movie.posterImageId);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1">
          {placeholder && (
            <div className="relative">
               <Image
                src={placeholder.imageUrl}
                alt={`Poster for ${movie.title}`}
                width={400}
                height={600}
                className="rounded-lg shadow-2xl object-cover w-full"
                data-ai-hint={placeholder.imageHint}
              />
              <div className="absolute top-4 right-4 z-10">
                <FavoriteButton movieId={movie.id} className="bg-background/70 backdrop-blur-sm" />
              </div>
            </div>
          )}
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">{movie.title}</h1>
          <div className="flex items-center gap-4 mb-6">
            <Badge variant="secondary" className="text-base flex items-center gap-1.5 px-3 py-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500"/>
              {movie.rating.toFixed(1)}
            </Badge>
            <Badge variant="outline" className="text-base px-3 py-1">{movie.genre}</Badge>
          </div>
          <p className="text-lg text-muted-foreground mb-8">
            {movie.summary}
          </p>

          <div className="mb-8">
            <h2 className="text-2xl font-headline font-semibold mb-3">Moods</h2>
            <div className="flex flex-wrap gap-2">
              {movie.moods.map((mood) => (
                <Badge key={mood} variant="default" className="capitalize text-sm">
                  {mood}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return movies.map((movie) => ({
    id: movie.id,
  }));
}
