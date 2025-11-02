import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface GameOverProps {
  isOpen: boolean;
  level: number;
  onRestart: () => void;
  onBackToMenu: () => void;
  onContinue: () => void;
}

const GameOver = ({ isOpen, level, onRestart, onBackToMenu, onContinue }: GameOverProps) => {
  const [aClicked, setAClicked] = useState(false);
  const [typedSequence, setTypedSequence] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const { toast } = useToast();
  const SECRET_CODE = "neonstrikearenaisthebest";

  useEffect(() => {
    if (!isOpen) {
      setAClicked(false);
      setTypedSequence("");
      setSecretUnlocked(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!aClicked || !isOpen) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      const newSequence = typedSequence + e.key.toLowerCase();
      setTypedSequence(newSequence);

      if (newSequence === SECRET_CODE) {
        setSecretUnlocked(true);
        toast({
          title: "🎮 Dev Secret Unlocked!",
          description: "You found the hidden code! Neon Strike Arena is the best!",
          duration: 5000,
        });
      } else if (!SECRET_CODE.startsWith(newSequence)) {
        setTypedSequence("");
      }
    };

    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [aClicked, typedSequence, isOpen, toast]);

  const handleAClick = () => {
    setAClicked(true);
    toast({
      title: "🔓 Secret Activated",
      description: "Now type the secret code...",
      duration: 2000,
    });
  };

  return (
    <Dialog open={isOpen}>
      <DialogContent 
        className="sm:max-w-md border-2 border-destructive"
        style={{ boxShadow: "0 0 20px rgba(239, 68, 68, 0.5)" }}
      >
        <DialogHeader>
          <DialogTitle className="text-3xl text-center text-destructive">
            G
            <span 
              onClick={handleAClick}
              className={`cursor-pointer transition-all ${aClicked ? 'text-primary animate-pulse' : ''}`}
              style={{ display: 'inline-block' }}
            >
              a
            </span>
            me Over
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="text-center">
            <p className="text-xl text-muted-foreground">You reached</p>
            <p className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Level {level}
            </p>
          </div>
          <div className="space-y-3">
            {secretUnlocked && (
              <Button
                onClick={onContinue}
                className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground animate-pulse"
                style={{ boxShadow: "0 0 30px rgba(0, 255, 255, 0.8)" }}
                size="lg"
              >
                🎮 Continue (Dev Secret) 🎮
              </Button>
            )}
            <Button
              onClick={onRestart}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              style={{ boxShadow: "var(--shadow-neon-cyan)" }}
              size="lg"
            >
              Play Again
            </Button>
            <Button
              onClick={onBackToMenu}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Main Menu
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GameOver;
