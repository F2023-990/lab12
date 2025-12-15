import Link from 'next/link';
import { genres } from '@/lib/data';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

export default function GenresPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">🎬 All Genres</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Explore movies by your favorite category.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {genres.map((genre) => (
          <Link href={`/movies?genre=${genre.name}`} key={genre.id} className="block">
            <Card className="h-32 flex items-center justify-center text-center p-4 transition-all duration-300 hover:shadow-xl hover:bg-primary/5 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-xl font-headline group-hover:text-primary">
                  {genre.name}
                </CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
