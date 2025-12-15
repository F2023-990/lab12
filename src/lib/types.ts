export interface Movie {
  id: string;
  title: string;
  genre: string;
  moods: string[];
  posterImageId: string;
  rating: number;
  summary: string;
}

export interface Genre {
  id: string;
  name: string;
}

export interface Mood {
  name: string;
  emoji: string;
}
