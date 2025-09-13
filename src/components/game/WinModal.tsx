"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PartyPopper } from "lucide-react";
import ConfettiExplosion from "@/components/common/Confetti";

interface WinModalProps {
  open: boolean;
  onPlayAgain: () => void;
  onChooseLetter: () => void;
  nextLevel: number;
}

export function WinModal({ open, onPlayAgain, onChooseLetter, nextLevel }: WinModalProps) {
  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-[425px] bg-background text-center p-8 border-accent shadow-2xl">
        {open && <ConfettiExplosion />}
        <DialogHeader>
          <div className="mx-auto bg-accent/20 rounded-full h-20 w-20 flex items-center justify-center mb-4 border-4 border-accent/30">
              <PartyPopper className="h-12 w-12 text-accent" />
          </div>
          <DialogTitle className="text-3xl font-bold font-headline text-foreground">You did it!</DialogTitle>
          <DialogDescription className="text-lg">
            Great job! You found all the letters. Ready for the next challenge?
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <p className="text-muted-foreground">Next round will be on level <span className="font-bold text-primary">{nextLevel}</span>.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={onPlayAgain} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">Play Again</Button>
            <Button onClick={onChooseLetter} size="lg" variant="outline">Choose New Letter</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
