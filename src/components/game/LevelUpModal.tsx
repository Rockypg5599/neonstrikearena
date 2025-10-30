import { Player } from "@/types/game";
import { getRandomUpgrades } from "@/lib/gameLogic";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useMemo } from "react";

interface LevelUpModalProps {
  isOpen: boolean;
  onSelect: (upgradeFn: (p: Player) => Player) => void;
  level: number;
}

const LevelUpModal = ({ isOpen, onSelect, level }: LevelUpModalProps) => {
  const upgrades = useMemo(() => getRandomUpgrades(3), [level]);

  return (
    <Dialog open={isOpen}>
      <DialogContent 
        className="sm:max-w-md border-2 border-secondary"
        style={{ boxShadow: "var(--shadow-neon-magenta)" }}
      >
        <DialogHeader>
          <DialogTitle className="text-3xl text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Level {level}!
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 py-4">
          <p className="text-center text-muted-foreground">Choose an upgrade:</p>
          {upgrades.map((upgrade) => (
            <Button
              key={upgrade.id}
              onClick={() => onSelect(upgrade.apply)}
              variant="outline"
              className="w-full h-auto flex flex-col items-start gap-2 p-4 border-2 border-accent hover:border-accent/80 hover:bg-accent/10 transition-all"
              style={{ boxShadow: "var(--shadow-neon-purple)" }}
            >
              <div className="flex items-center gap-3 w-full">
                <span className="text-3xl">{upgrade.icon}</span>
                <div className="flex-1 text-left">
                  <div className="font-bold text-lg">{upgrade.name}</div>
                  <div className="text-sm text-muted-foreground">{upgrade.description}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LevelUpModal;
