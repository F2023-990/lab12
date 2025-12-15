import Link from 'next/link';
import { Film } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <nav className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 font-headline text-2xl font-bold">
          <Film className="h-8 w-8" />
          Moodie Movie
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/genres">Genres</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/favorites">Favorites</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
