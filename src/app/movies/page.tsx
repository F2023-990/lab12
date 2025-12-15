import { movies, moodToGenre } from '@/lib/data';
import type { Movie } from '@/lib/types';
import { MovieCard } from '@/components/MovieCard';

export default function MoviesPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const mood = searchParams?.mood as string | undefined;
  const genre = searchParams?.genre as string | undefined;

  let filteredMovies: Movie[] = [];
  let title = "Discover Movies";

  if (mood) {
    const genresForMood = moodToGenre[mood.toLowerCase()] || [];
    filteredMovies = movies.filter((movie) =>
      genresForMood.includes(movie.genre)
    );
    title = `Movies for a ${mood} mood`;
  } else if (genre) {
    filteredMovies = movies.filter(
      (movie) => movie.genre.toLowerCase() === genre.toLowerCase()
    );
    title = `${genre} Movies`;
  } else {
    filteredMovies = movies;
    title = "All Movies";
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold capitalize">{title}</h1>
      </div>
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
            <p className="text-2xl text-muted-foreground">No movies found for this selection.</p>
        </div>
      )}
    </div>
  );
}
