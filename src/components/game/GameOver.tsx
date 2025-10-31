import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface GameOverProps {
  isOpen: boolean;
  level: number;
  onRestart: () => void;
  onBackToMenu: () => void;
}

const GameOver = ({ isOpen, level, onRestart, onBackToMenu }: GameOverProps) => {
  return (
    <Dialog open={isOpen}>
      <DialogContent 
        className="sm:max-w-md border-2 border-destructive"
        style={{ boxShadow: "0 0 20px rgba(239, 68, 68, 0.5)" }}
      >
        <DialogHeader>
          <DialogTitle className="text-3xl text-center text-destructive">
            Game Over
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
