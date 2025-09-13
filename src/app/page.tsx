import { Header } from '@/components/common/Header';
import { alphabet } from '@/lib/alphabet';
import { words } from '@/lib/words';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-foreground tracking-tight">Choose a Letter!</h2>
          <p className="mt-2 text-lg text-muted-foreground">Click on a letter to start learning and playing.</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {alphabet.map((letter) => (
            <Link key={letter} href={`/letter/${letter.toLowerCase()}`} passHref>
              <Card className="aspect-square flex items-center justify-center bg-card hover:bg-accent/20 transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                <CardContent className="p-0">
                  <span className="text-5xl md:text-6xl font-bold font-headline text-primary">
                    {letter}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16 mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline text-foreground tracking-tight">Learn some Words!</h2>
          <p className="mt-2 text-lg text-muted-foreground">Click on a word to see something cool.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {words.map((word) => (
            <Link key={word} href={`/letter/${word[0].toLowerCase()}`} passHref>
              <Card className="flex items-center justify-center p-4 bg-card hover:bg-accent/20 transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:shadow-lg cursor-pointer h-24">
                <CardContent className="p-0">
                  <span className="text-2xl font-bold font-headline text-primary">
                    {word}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
      <footer className="text-center py-4 text-muted-foreground text-sm">
        Made with ❤️ for little learners.
      </footer>
    </div>
  );
}
