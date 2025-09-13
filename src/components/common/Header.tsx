import { BookMarked } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-card py-4 px-4 sm:px-6 lg:px-8 border-b">
      <div className="container mx-auto flex items-center justify-center sm:justify-start">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <div className="bg-primary p-2 rounded-lg">
            <BookMarked className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-headline tracking-tight text-foreground">
            Teacher Explorers
          </h1>
        </Link>
      </div>
    </header>
  );
}
