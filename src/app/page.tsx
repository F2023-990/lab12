import Link from 'next/link';
import { moods } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight">
          Moodie Movie
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          Find the perfect movie to match your feelings.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-headline">
            How are you feeling today?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {moods.map((mood) => (
              <Button
                key={mood.name}
                asChild
                size="lg"
                variant="outline"
                className="flex h-20 flex-col gap-2 text-lg transition-transform hover:scale-105 hover:bg-accent/10 hover:text-accent-foreground"
              >
                <Link href={`/movies?mood=${mood.name.toLowerCase()}`}>
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="font-medium">{mood.name}</span>
                </Link>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
