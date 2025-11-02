import { Player } from "@/types/game";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface GameStatsProps {
  player: Player;
  onMaxAbilities?: () => void;
  wave?: number;
  isHardcoreMode?: boolean;
  onWaveSkip?: (wave: number) => void;
}

const GameStats = ({ player, onMaxAbilities, wave = 1, isHardcoreMode = false, onWaveSkip }: GameStatsProps) => {
  const healthPercent = (player.health / player.maxHealth) * 100;
  const xpPercent = (player.xp / player.xpToNextLevel) * 100;
  const [clickSequence, setClickSequence] = useState<string[]>([]);
  const [waveClickSequence, setWaveClickSequence] = useState<string[]>([]);
  const { toast } = useToast();
  const SECRET_SEQUENCE = ["L", "H", "E", "D"];
  const WAVE_SECRET_SEQUENCE = ["E", "V", "A", "W"];

  const handleLetterClick = (letter: string) => {
    const newSequence = [...clickSequence, letter];
    
    if (newSequence.length > SECRET_SEQUENCE.length) {
      setClickSequence([letter]);
      return;
    }

    const isCorrectSoFar = SECRET_SEQUENCE.slice(0, newSequence.length).every(
      (char, idx) => char === newSequence[idx]
    );

    if (!isCorrectSoFar) {
      setClickSequence([letter]);
      return;
    }

    setClickSequence(newSequence);

    if (newSequence.length === SECRET_SEQUENCE.length) {
      toast({
        title: "🔥 GOD MODE ACTIVATED 🔥",
        description: "All abilities maxed out!",
        duration: 5000,
      });
      onMaxAbilities?.();
      setClickSequence([]);
    }
  };

  const handleWaveLetterClick = (letter: string) => {
    const newSequence = [...waveClickSequence, letter];
    
    if (newSequence.length > WAVE_SECRET_SEQUENCE.length) {
      setWaveClickSequence([letter]);
      return;
    }

    const isCorrectSoFar = WAVE_SECRET_SEQUENCE.slice(0, newSequence.length).every(
      (char, idx) => char === newSequence[idx]
    );

    if (!isCorrectSoFar) {
      setWaveClickSequence([letter]);
      return;
    }

    setWaveClickSequence(newSequence);

    if (newSequence.length === WAVE_SECRET_SEQUENCE.length) {
      const input = prompt("Enter wave number to skip to:");
      if (input) {
        const waveNumber = parseInt(input, 10);
        if (!isNaN(waveNumber) && waveNumber > 0 && waveNumber <= 999) {
          onWaveSkip?.(waveNumber);
          toast({
            title: "⚡ Wave Skip Activated!",
            description: `Jumped to wave ${waveNumber}`,
            duration: 3000,
          });
        } else {
          toast({
            title: "Invalid Wave Number",
            description: "Please enter a number between 1 and 999",
            variant: "destructive",
          });
        }
      }
      setWaveClickSequence([]);
    }
  };

  return (
    <div className="w-full max-w-3xl space-y-3 p-4 bg-card/50 backdrop-blur-sm border-2 border-primary/30 rounded-lg">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-bold text-primary animate-neon-pulse">
          <span 
            onClick={() => handleLetterClick("L")}
            className="cursor-pointer hover:text-secondary transition-colors"
            style={{ display: 'inline-block' }}
          >
            L
          </span>
          evel {player.level}
        </div>
        <div className="flex gap-4 text-sm items-center">
          {isHardcoreMode && (
            <div className="text-red-500 font-bold text-lg">
              🔥 HARDCORE 🔥
            </div>
          )}
          <div className="text-muted-foreground font-bold text-lg">
            <span 
              onClick={() => handleWaveLetterClick("W")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              W
            </span>
            <span 
              onClick={() => handleWaveLetterClick("A")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              a
            </span>
            <span 
              onClick={() => handleWaveLetterClick("V")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              v
            </span>
            <span 
              onClick={() => handleWaveLetterClick("E")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              e
            </span>: <span className="text-accent">{wave}</span>
          </div>
          <div className="text-muted-foreground">
            <span 
              onClick={() => handleLetterClick("D")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              D
            </span>
            MG: <span className="text-foreground font-bold">{Math.floor(player.damage)}</span>
          </div>
          <div className="text-muted-foreground">
            SPD: <span className="text-foreground font-bold">{player.speed.toFixed(1)}</span>
          </div>
          <div className="text-muted-foreground">
            ATS: <span className="text-foreground font-bold">{player.attackSpeed.toFixed(1)}</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            <span 
              onClick={() => handleLetterClick("H")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              H
            </span>
            ealth
          </span>
          <span className="text-foreground font-bold">
            {Math.floor(player.health)} / {player.maxHealth}
          </span>
        </div>
        <Progress 
          value={healthPercent} 
          className="h-3"
          style={{ 
            boxShadow: healthPercent > 30 ? "0 0 10px rgba(0, 255, 0, 0.5)" : "0 0 10px rgba(255, 0, 0, 0.5)" 
          }}
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            <span 
              onClick={() => handleLetterClick("E")}
              className="cursor-pointer hover:text-secondary transition-colors"
              style={{ display: 'inline-block' }}
            >
              E
            </span>
            xperience
          </span>
          <span className="text-secondary font-bold">
            {Math.floor(player.xp)} / {player.xpToNextLevel}
          </span>
        </div>
        <Progress 
          value={xpPercent} 
          className="h-3"
          style={{ boxShadow: "0 0 10px rgba(255, 0, 255, 0.5)" }}
        />
      </div>
    </div>
  );
};

export default GameStats;
