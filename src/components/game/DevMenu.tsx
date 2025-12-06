import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Player } from "@/types/game";
import { Zap, Heart, Skull, TrendingUp, Users, Bomb, Shield, Unlock } from "lucide-react";

interface DevMenuProps {
  isOpen: boolean;
  onClose: () => void;
  player: Player;
  onUpdatePlayer: (updater: (p: Player) => Player) => void;
  onSpawnEnemies: (count: number) => void;
  onClearEnemies: () => void;
  onAddCoins: (amount: number) => void;
  onUnlockAll?: () => void;
}

const DevMenu = ({ 
  isOpen, 
  onClose, 
  player, 
  onUpdatePlayer,
  onSpawnEnemies,
  onClearEnemies,
  onAddCoins,
  onUnlockAll
}: DevMenuProps) => {
  const [enemyCount, setEnemyCount] = useState(10);
  const [coinAmount, setCoinAmount] = useState(1000);

  const handleGodModeToggle = () => {
    onUpdatePlayer((p) => ({ ...p, godMode: !p.godMode }));
  };

  const handleHealFull = () => {
    onUpdatePlayer((p) => ({ ...p, health: p.maxHealth }));
  };

  const handleLevelUp = () => {
    onUpdatePlayer((p) => ({ 
      ...p, 
      level: p.level + 1,
      xp: 0,
      xpToNextLevel: Math.floor(p.xpToNextLevel * 1.5)
    }));
  };

  const handleMaxStats = () => {
    onUpdatePlayer((p) => ({ 
      ...p, 
      damage: p.damage * 2,
      speed: p.speed * 1.5,
      attackSpeed: p.attackSpeed * 1.5,
      attackRange: p.attackRange * 1.5,
      maxHealth: p.maxHealth + 200,
      health: p.maxHealth + 200,
      healthRegen: 10,
      critChance: 0.5,
      critDamage: 3,
    }));
  };

  const handleAddShield = () => {
    onUpdatePlayer((p) => ({ ...p, shield: (p.shield || 0) + 100 }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl bg-background/95 border-primary max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary flex items-center gap-2">
            <Zap className="w-6 h-6" />
            Developer Console
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Player Stats */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">Player Status</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="p-2 bg-muted/50 rounded">Level: {player.level}</div>
              <div className="p-2 bg-muted/50 rounded">HP: {Math.floor(player.health)}/{player.maxHealth}</div>
              <div className="p-2 bg-muted/50 rounded">Damage: {Math.floor(player.damage)}</div>
              <div className="p-2 bg-muted/50 rounded">Speed: {player.speed.toFixed(1)}</div>
              <div className="p-2 bg-muted/50 rounded">Shield: {player.shield || 0}</div>
              <div className="p-2 bg-muted/50 rounded">God Mode: {player.godMode ? "ON" : "OFF"}</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={handleHealFull}
                className="bg-green-600 hover:bg-green-700"
              >
                <Heart className="w-4 h-4 mr-2" />
                Heal Full
              </Button>
              <Button
                onClick={handleLevelUp}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Level Up
              </Button>
              <Button
                onClick={handleMaxStats}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Zap className="w-4 h-4 mr-2" />
                Max Stats
              </Button>
              <Button
                onClick={handleAddShield}
                className="bg-cyan-600 hover:bg-cyan-700"
              >
                <Shield className="w-4 h-4 mr-2" />
                +100 Shield
              </Button>
            </div>
          </div>

          {/* God Mode Toggle */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">God Mode</h3>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded">
              <Label htmlFor="god-mode" className="cursor-pointer">
                Invincibility & No Level Limits
              </Label>
              <Switch
                id="god-mode"
                checked={player.godMode}
                onCheckedChange={handleGodModeToggle}
              />
            </div>
          </div>

          {/* Enemy Controls */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">Enemy Controls</h3>
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={enemyCount}
                  onChange={(e) => setEnemyCount(Number(e.target.value))}
                  min={1}
                  max={100}
                  className="bg-background border-primary/50"
                />
                <Button
                  onClick={() => onSpawnEnemies(enemyCount)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Spawn
                </Button>
              </div>
              <Button
                onClick={onClearEnemies}
                className="w-full bg-orange-600 hover:bg-orange-700"
              >
                <Bomb className="w-4 h-4 mr-2" />
                Clear All Enemies
              </Button>
            </div>
          </div>

          {/* Coins */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">Currency</h3>
            <div className="flex gap-2">
              <Input
                type="number"
                value={coinAmount}
                onChange={(e) => setCoinAmount(Number(e.target.value))}
                min={1}
                max={999999}
                className="bg-background border-primary/50"
              />
              <Button
                onClick={() => onAddCoins(coinAmount)}
                className="bg-yellow-600 hover:bg-yellow-700"
              >
                Add Coins
              </Button>
            </div>
          </div>

          {/* Unlock All */}
          {onUnlockAll && (
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-primary">Unlockables</h3>
              <Button
                onClick={onUnlockAll}
                className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-700 hover:via-pink-700 hover:to-orange-600"
              >
                <Unlock className="w-4 h-4 mr-2" />
                Unlock All Skins & Auras
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DevMenu;
