"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getNewDifficulty } from '@/lib/actions';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Star } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { WinModal } from '@/components/game/WinModal';

type CardState = 'hidden' | 'matched' | 'incorrect';

interface GameCard {
  id: number;
  letter: string;
  state: CardState;
}

const shuffleArray = (array: any[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const LEVEL_CONFIG = {
  1: { total: 4, correct: 2, cols: 2 },
  2: { total: 6, correct: 3, cols: 3 },
  3: { total: 8, correct: 4, cols: 4 },
  4: { total: 12, correct: 5, cols: 4 },
  5: { total: 16, correct: 6, cols: 4 },
};

export default function GamePage() {
  const router = useRouter();
  const params = useParams();
  const targetLetter = (params.letter as string).toUpperCase();

  const [level, setLevel] = useState(1);
  const [nextLevel, setNextLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [gameCards, setGameCards] = useState<GameCard[]>([]);
  const [isWon, setIsWon] = useState(false);

  const generateGame = useCallback(() => {
    setIsWon(false);
    const config = LEVEL_CONFIG[level as keyof typeof LEVEL_CONFIG] || LEVEL_CONFIG[1];
    const otherLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('').filter(l => l !== targetLetter);
    
    let cards: { letter: string }[] = [];
    for (let i = 0; i < config.correct; i++) {
      cards.push({ letter: targetLetter });
    }
    for (let i = 0; i < config.total - config.correct; i++) {
      const randomLetter = otherLetters[Math.floor(Math.random() * otherLetters.length)];
      cards.push({ letter: randomLetter });
    }

    const shuffledCards = shuffleArray(cards).map((card, index) => ({
      id: index,
      letter: card.letter,
      state: 'hidden' as CardState,
    }));
    
    setGameCards(shuffledCards);
  }, [level, targetLetter]);

  useEffect(() => {
    generateGame();
  }, [level, generateGame]);

  const correctCardsToFind = useMemo(() => {
    return (LEVEL_CONFIG[level as keyof typeof LEVEL_CONFIG] || LEVEL_CONFIG[1]).correct;
  }, [level]);

  const handleCardClick = (clickedCard: GameCard) => {
    if (clickedCard.state !== 'hidden' || isWon) return;

    setAttempts(prev => prev + 1);

    if (clickedCard.letter === targetLetter) {
      setGameCards(prevCards => 
        prevCards.map(card => 
          card.id === clickedCard.id ? { ...card, state: 'matched' } : card
        )
      );
      setScore(prev => prev + 10);
    } else {
      setGameCards(prevCards => 
        prevCards.map(card => 
          card.id === clickedCard.id ? { ...card, state: 'incorrect' } : card
        )
      );
      setScore(prev => Math.max(0, prev - 5));
      setTimeout(() => {
         setGameCards(prevCards => 
            prevCards.map(card => 
              card.id === clickedCard.id ? { ...card, state: 'hidden' } : card
            )
          );
      }, 1000);
    }
  };

  const matchedCards = useMemo(() => {
    return gameCards.filter(c => c.state === 'matched').length;
  }, [gameCards]);

  useEffect(() => {
    if (correctCardsToFind > 0 && matchedCards === correctCardsToFind && !isWon) {
      setIsWon(true);
      getNewDifficulty({ score, attempts, level }).then(result => {
        let newLvl = Math.max(1, Math.min(5, result.adjustedLevel));
        if (newLvl === level && level < 5) newLvl++;
        setNextLevel(newLvl);
      });
    }
  }, [matchedCards, correctCardsToFind, score, attempts, level, isWon]);
  
  const handlePlayAgain = () => {
    setLevel(nextLevel);
  };

  const handleChooseLetter = () => {
    router.push('/');
  };

  const gridCols = LEVEL_CONFIG[level as keyof typeof LEVEL_CONFIG]?.cols || 2;

  return (
    <>
      <WinModal open={isWon} onPlayAgain={handlePlayAgain} onChooseLetter={handleChooseLetter} nextLevel={nextLevel} />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8 sm:py-12 flex flex-col items-center">
          <div className="w-full max-w-4xl">
            <div className="mb-6 self-start">
              <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
                <Link href={`/letter/${targetLetter.toLowerCase()}`}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Letter {targetLetter}
                </Link>
              </Button>
            </div>
            
            <div className="text-center mb-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-headline text-foreground">Find all the '{targetLetter}'s!</h2>
              <div className="flex justify-center items-center flex-wrap gap-4 md:gap-6 mt-4 text-lg">
                <p>Level: <span className="font-bold text-primary">{level}</span></p>
                <div className="flex items-center gap-1">
                  <span className="text-muted-foreground">Found:</span>
                  {Array.from({ length: correctCardsToFind }).map((_, i) => (
                    <Star key={i} className={cn("h-6 w-6 transition-all duration-300", i < matchedCards ? "text-accent fill-accent scale-110" : "text-muted-foreground/30")} />
                  ))}
                </div>
              </div>
            </div>

            <div className={`grid gap-4`} style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}>
              {gameCards.map(card => (
                <Card 
                  key={card.id} 
                  onClick={() => handleCardClick(card)}
                  className={cn(
                    "aspect-square flex items-center justify-center cursor-pointer transition-all duration-300",
                    card.state === 'hidden' && "bg-primary/10 hover:bg-primary/20 border-2 border-dashed",
                    card.state === 'matched' && "bg-green-400 border-green-600 scale-105 shadow-lg",
                    card.state === 'incorrect' && "bg-red-400 border-red-600 animate-shake",
                  )}
                >
                  <CardContent className="p-0">
                    <span className={cn(
                      "text-5xl md:text-6xl font-bold font-headline transition-opacity duration-300",
                      card.state === 'hidden' ? 'opacity-0' : 'opacity-100',
                      card.state === 'matched' ? 'text-white' : 'text-primary'
                    )}>
                      {card.letter}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
