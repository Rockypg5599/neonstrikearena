import { Player } from "@/types/game";
import { Progress } from "@/components/ui/progress";

interface GameStatsProps {
  player: Player;
}

const GameStats = ({ player }: GameStatsProps) => {
  const healthPercent = (player.health / player.maxHealth) * 100;
  const xpPercent = (player.xp / player.xpToNextLevel) * 100;

  return (
    <div className="w-full max-w-3xl space-y-3 p-4 bg-card/50 backdrop-blur-sm border-2 border-primary/30 rounded-lg">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-bold text-primary animate-neon-pulse">
          Level {player.level}
        </div>
        <div className="flex gap-4 text-sm">
          <div className="text-muted-foreground">
            DMG: <span className="text-foreground font-bold">{Math.floor(player.damage)}</span>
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
          <span className="text-muted-foreground">Health</span>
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
          <span className="text-muted-foreground">Experience</span>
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
