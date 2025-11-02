import { Button } from "@/components/ui/button";
import { Play, HelpCircle } from "lucide-react";

interface MainMenuProps {
  onStartGame: () => void;
  onShowHelp: () => void;
  onSecretUnlock: () => void;
}

const MainMenu = ({ onStartGame, onShowHelp, onSecretUnlock }: MainMenuProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-4">
        <h1 
          onDoubleClick={onSecretUnlock}
          className="text-7xl md:text-9xl font-bold animate-neon-pulse bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent cursor-default select-none"
        >
          NEON ARENA
        </h1>
        <p className="text-2xl text-muted-foreground">
          Survive the waves. Level up. Dominate.
        </p>
      </div>

      <div className="flex flex-col gap-4 w-64">
        <Button
          onClick={onStartGame}
          size="lg"
          className="text-xl h-16 gap-3 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
        >
          <Play className="w-6 h-6" />
          Start Game
        </Button>

        <Button
          onClick={onShowHelp}
          variant="outline"
          size="lg"
          className="text-xl h-16 gap-3"
        >
          <HelpCircle className="w-6 h-6" />
          How to Play
        </Button>
      </div>
    </div>
  );
};

export default MainMenu;
