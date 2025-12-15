'use client';

import { FavoritesProvider } from '@/contexts/FavoritesContext';
import { Toaster } from "@/components/ui/toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <FavoritesProvider>
      {children}
      <Toaster />
    </FavoritesProvider>
  );
}
