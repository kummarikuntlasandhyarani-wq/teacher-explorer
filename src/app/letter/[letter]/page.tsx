import { getSoundAssociations } from "@/lib/actions";
import { Header } from "@/components/common/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Gamepad2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default async function LetterPage({ params }: { params: { letter: string } }) {
  const upperCaseLetter = params.letter.toUpperCase();
  const { soundAssociations } = await getSoundAssociations({ letter: upperCaseLetter });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12">
        <div className="mb-6">
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Alphabet
            </Link>
          </Button>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <div className="relative">
             <div className="absolute -inset-2 bg-accent/30 rounded-full blur-2xl animate-pulse delay-500"></div>
            <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center bg-white rounded-full shadow-2xl border-4 border-accent">
              <span className="text-9xl font-bold font-headline text-primary" style={{ textShadow: '4px 4px 0px hsl(var(--accent))' }}>
                {upperCaseLetter}
              </span>
            </div>
          </div>
          
          <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Sparkles className="text-accent"/>
                Fun Sounds for "{upperCaseLetter}"
              </CardTitle>
              <CardDescription>
                Here are some words and sounds that start with {upperCaseLetter}!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {soundAssociations.map((sound, index) => (
                  <Badge key={index} className="text-base py-2 px-4 bg-primary/10 text-foreground font-semibold rounded-full border-2 border-primary/20">
                    {sound}
                  </Badge>
                ))}
              </div>
              <div className="mt-8 text-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transform hover:scale-105 transition-transform duration-200">
                  <Link href={`/letter/${params.letter}/game`}>
                    <Gamepad2 className="mr-2 h-6 w-6" />
                    Play a Game!
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
