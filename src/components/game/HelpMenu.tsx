import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { ENEMY_TYPES } from "@/lib/gameLogic";

interface HelpMenuProps {
  onClose: () => void;
}

const HelpMenu = ({ onClose }: HelpMenuProps) => {
  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4"
        >
          <X className="w-6 h-6" />
        </Button>

        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          How to Play
        </h2>

        <div className="space-y-6">
          {/* Controls Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-primary">Controls</h3>
            <div className="space-y-2 text-muted-foreground">
              <p className="flex items-center gap-3">
                <span className="font-mono bg-primary/20 px-3 py-1 rounded">W A S D</span>
                <span>or</span>
                <span className="font-mono bg-primary/20 px-3 py-1 rounded">Arrow Keys</span>
                <span>- Move your character</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="font-mono bg-primary/20 px-3 py-1 rounded">Auto</span>
                <span>- Attacks automatically target nearest enemy</span>
              </p>
            </div>
          </div>

          {/* Objective Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-primary">Objective</h3>
            <p className="text-muted-foreground">
              Survive as long as possible against waves of enemies. Gain XP by defeating enemies to level up and choose powerful upgrades. Each level increases enemy difficulty!
            </p>
          </div>

          {/* Enemy Types Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-primary">Enemy Types</h3>
            <div className="grid gap-4">
              {ENEMY_TYPES.map((enemy) => (
                <div
                  key={enemy.type}
                  className="flex items-start gap-4 p-4 rounded-lg border border-border bg-background/50"
                >
                  <div
                    className="w-12 h-12 rounded-full flex-shrink-0"
                    style={{
                      backgroundColor: enemy.color,
                      boxShadow: `0 0 20px ${enemy.color}`,
                    }}
                  />
                  <div>
                    <h4 className="text-xl font-semibold capitalize mb-2" style={{ color: enemy.color }}>
                      {enemy.type}
                    </h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Health: {Math.round(enemy.healthMultiplier * 100)}%</p>
                      <p>Speed: {Math.round(enemy.speedMultiplier * 100)}%</p>
                      <p>Damage: {Math.round(enemy.damageMultiplier * 100)}%</p>
                      <p>XP Reward: {Math.round(enemy.xpMultiplier * 100)}%</p>
                      {enemy.type === "basic" && (
                        <p className="text-primary">Most common enemy with balanced stats</p>
                      )}
                      {enemy.type === "fast" && (
                        <p className="text-primary">Quick but fragile - dodge carefully!</p>
                      )}
                      {enemy.type === "tank" && (
                        <p className="text-primary">Slow but very durable and dangerous</p>
                      )}
                      {enemy.type === "elite" && (
                        <p className="text-primary">Rare powerful enemy with high rewards</p>
                      )}
                      {enemy.type === "shooter" && (
                        <p className="text-primary">Ranged attacker - fires projectiles from distance</p>
                      )}
                      {enemy.type === "sniper" && (
                        <p className="text-primary">Long-range specialist with devastating damage</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Section */}
          <div>
            <h3 className="text-2xl font-semibold mb-3 text-primary">Tips</h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Keep moving to avoid getting surrounded</li>
              <li>Dodge red projectiles from shooter enemies</li>
              <li>Balance offensive and defensive upgrades</li>
              <li>Saw blades and pets provide passive damage</li>
              <li>Slow field helps control fast enemies</li>
              <li>Piercing and multishot scale well in late game</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button onClick={onClose} size="lg" className="w-48">
            Got it!
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HelpMenu;
