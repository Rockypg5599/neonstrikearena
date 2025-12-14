import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Aura, AuraType } from "@/types/shop";
import { Coins, Lock, Sparkles, Zap } from "lucide-react";

interface AuraShopProps {
  coins: number;
  purchasedAuras: string[];
  equippedAura: AuraType;
  onBuyAura: (aura: Aura) => void;
  onEquipAura: (type: AuraType) => void;
  onClose: () => void;
}

const AURAS: Aura[] = [
  { id: "none", name: "No Aura", type: "none", price: 0, description: "Pure and simple", buff: {} },
  { id: "blue", name: "Cyan Pulse", type: "blue", price: 150, description: "Cool blue energy waves", buff: { speed: 1.1 } },
  { id: "purple", name: "Void Ring", type: "purple", price: 200, description: "Purple mystical circle", buff: { damage: 1.15 } },
  { id: "fire", name: "Flame Core", type: "fire", price: 250, description: "Burning orange fire", buff: { damage: 1.2, attackSpeed: 1.1 } },
  { id: "ice", name: "Frost Shield", type: "ice", price: 300, description: "Icy cyan protection", buff: { health: 1.2 } },
  { id: "lightning", name: "Storm Aura", type: "lightning", price: 350, description: "Crackling yellow bolts", buff: { attackSpeed: 1.3 } },
  { id: "shadow", name: "Shadow Veil", type: "shadow", price: 400, description: "Dark purple shadows", buff: { damage: 1.25, speed: 1.15 } },
  { id: "cosmic", name: "Cosmic Flow", type: "cosmic", price: 500, description: "Deep space energy", buff: { xpMultiplier: 1.4, attackSpeed: 1.2 } },
  { id: "toxic", name: "Toxic Miasma", type: "toxic", price: 550, description: "Poisonous green gas", buff: { damage: 1.3 } },
  { id: "holy", name: "Divine Light", type: "holy", price: 600, description: "Golden holy radiance", buff: { health: 1.3, xpMultiplier: 1.2 } },
  { id: "blood", name: "Blood Moon", type: "blood", price: 650, description: "Crimson red power", buff: { damage: 1.35, health: 1.15 } },
  { id: "storm", name: "Thunder Fury", type: "storm", price: 700, description: "Electric blue storm", buff: { attackSpeed: 1.35, speed: 1.1 } },
  { id: "void", name: "Void Embrace", type: "void", price: 800, description: "Black hole energy", buff: { damage: 1.4 } },
  { id: "celestial", name: "Celestial Harmony", type: "celestial", price: 1000, description: "Stars and galaxies", buff: { speed: 1.2, health: 1.2, xpMultiplier: 1.3 } },
  // Secret auras - require special unlocks
  { id: "rainbow", name: "Rainbow Soul", type: "rainbow", price: 0, description: "Click L-H-E-D in main menu", buff: { xpMultiplier: 1.5 } },
  { id: "god", name: "Divine Power", type: "god", price: 0, description: "Activate God Mode in-game", buff: { speed: 1.5, damage: 1.5, health: 1.5 } },
  { id: "hardcore", name: "Hardcore Champion", type: "hardcore", price: 0, description: "Survive 100 waves in Hardcore", buff: { damage: 1.3, xpMultiplier: 1.25 } },
  { id: "cursed", name: "Cursed Ascension", type: "cursed", price: 0, description: "Type 'CURSED' in main menu", buff: { damage: 1.5, xpMultiplier: 1.4 } },
  { id: "glitch", name: "Glitch Matrix", type: "glitch", price: 0, description: "Die 50 times total", buff: { attackSpeed: 1.5, speed: 1.3 } },
  { id: "eternal", name: "Eternal Guardian", type: "eternal", price: 0, description: "Reach level 50 in one run", buff: { health: 1.6, xpMultiplier: 1.3 } },
  { id: "phoenix", name: "Phoenix Flame", type: "phoenix", price: 0, description: "Kill 1000 enemies total", buff: { damage: 1.4, health: 1.4 } },
  { id: "necro", name: "Necromancer", type: "necro", price: 0, description: "Survive with 1 HP 10 times", buff: { damage: 1.6, attackSpeed: 1.4 } },
];

const AuraShop = ({ coins, purchasedAuras, equippedAura, onBuyAura, onEquipAura, onClose }: AuraShopProps) => {
  const renderAuraPreview = (type: AuraType) => {
    const colorConfig: Record<AuraType, { fill: string; rings: string[]; gradientId?: string }> = {
      none: { fill: "transparent", rings: [] },
      blue: { fill: "#00ffff", rings: ["#00ffff", "#0088ff"] },
      purple: { fill: "#ff00ff", rings: ["#ff00ff", "#8800ff"] },
      fire: { fill: "#ff6600", rings: ["#ff6600", "#ff0000"] },
      ice: { fill: "#00ffff", rings: ["#00ffff", "#0088ff"] },
      lightning: { fill: "#ffff00", rings: ["#ffff00", "#88ff00"] },
      shadow: { fill: "#8800ff", rings: ["#8800ff", "#440088"] },
      cosmic: { fill: "#0044ff", rings: ["#0044ff", "#8800ff", "#ff00ff"] },
      toxic: { fill: "#00ff00", rings: ["#00ff00", "#88ff00"] },
      holy: { fill: "#ffff00", rings: ["#ffff00", "#ffffff"] },
      blood: { fill: "#ff0000", rings: ["#ff0000", "#880000"] },
      storm: { fill: "#0088ff", rings: ["#0088ff", "#ffff00"] },
      void: { fill: "#000000", rings: ["#440044", "#000000"] },
      celestial: { fill: "url(#celestial-gradient)", rings: ["url(#celestial-gradient)"], gradientId: "celestial" },
      rainbow: { fill: "url(#rainbow-gradient)", rings: ["url(#rainbow-gradient)"], gradientId: "rainbow" },
      god: { fill: "url(#god-gradient)", rings: ["url(#god-gradient)"], gradientId: "god" },
      hardcore: { fill: "url(#hardcore-gradient)", rings: ["url(#hardcore-gradient)"], gradientId: "hardcore" },
      cursed: { fill: "url(#cursed-gradient)", rings: ["url(#cursed-gradient)"], gradientId: "cursed" },
      glitch: { fill: "url(#glitch-gradient)", rings: ["url(#glitch-gradient)"], gradientId: "glitch" },
      eternal: { fill: "url(#eternal-gradient)", rings: ["url(#eternal-gradient)"], gradientId: "eternal" },
      phoenix: { fill: "url(#phoenix-gradient)", rings: ["url(#phoenix-gradient)"], gradientId: "phoenix" },
      necro: { fill: "url(#necro-gradient)", rings: ["url(#necro-gradient)"], gradientId: "necro" },
    };

    const config = colorConfig[type];

    return (
      <svg width="120" height="120" viewBox="0 0 100 100" className="drop-shadow-lg">
        <defs>
          <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="33%" stopColor="#00ff00" />
            <stop offset="66%" stopColor="#0000ff" />
            <stop offset="100%" stopColor="#ff0000" />
          </linearGradient>
          <linearGradient id="god-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffff00" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffff00" />
          </linearGradient>
          <linearGradient id="hardcore-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="50%" stopColor="#000000" />
            <stop offset="100%" stopColor="#ff0000" />
          </linearGradient>
          <linearGradient id="celestial-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0044ff" />
            <stop offset="50%" stopColor="#ff00ff" />
            <stop offset="100%" stopColor="#00ffff" />
          </linearGradient>
          <linearGradient id="cursed-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#440044" />
            <stop offset="50%" stopColor="#ff0000" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
          <linearGradient id="glitch-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ff00" />
            <stop offset="25%" stopColor="#ff00ff" />
            <stop offset="50%" stopColor="#00ffff" />
            <stop offset="75%" stopColor="#ff0000" />
            <stop offset="100%" stopColor="#00ff00" />
          </linearGradient>
          <linearGradient id="eternal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#88ddff" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="phoenix-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff4400" />
            <stop offset="50%" stopColor="#ffff00" />
            <stop offset="100%" stopColor="#ff4400" />
          </linearGradient>
          <linearGradient id="necro-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ff00" />
            <stop offset="50%" stopColor="#000000" />
            <stop offset="100%" stopColor="#880088" />
          </linearGradient>
          <filter id={`aura-glow-${type}`}>
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter={`url(#aura-glow-${type})`}>
          <circle cx="50" cy="50" r="18" fill="hsl(var(--card))" stroke={config.fill} strokeWidth="2" />
          {type !== "none" && config.rings.map((color, i) => (
            <circle 
              key={i} 
              cx="50" 
              cy="50" 
              r={32 + i * 8} 
              fill="none" 
              stroke={color} 
              strokeWidth="3" 
              opacity={0.6 - i * 0.15}
            />
          ))}
        </g>
      </svg>
    );
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-auto border-2 border-secondary shadow-[0_0_30px_hsl(var(--secondary)/0.3)] animate-scale-in">
        <CardHeader className="border-b border-secondary/20 bg-gradient-to-r from-background via-secondary/5 to-background">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent animate-neon-pulse flex items-center gap-2">
                <Zap className="w-8 h-8 text-secondary" />
                Aura Shop
              </CardTitle>
              <CardDescription className="text-lg mt-1">Emanate your legendary power</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold text-secondary bg-card/50 px-4 py-2 rounded-lg border border-secondary/30">
              <Coins className="w-8 h-8 animate-neon-pulse" />
              {coins}
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6">
          {AURAS.filter((aura) => {
            const secretAuras = ["rainbow", "god", "hardcore", "cursed", "glitch", "eternal", "phoenix", "necro"];
            return !secretAuras.includes(aura.type) || purchasedAuras.includes(aura.id);
          }).map((aura) => {
            const isPurchased = purchasedAuras.includes(aura.id);
            const isEquipped = equippedAura === aura.type;
            const canAfford = coins >= aura.price;
            const isSecret = aura.price === 0 && aura.id !== "none";

            return (
              <Card 
                key={aura.id} 
                className={`border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  isEquipped 
                    ? "border-secondary shadow-[0_0_20px_hsl(var(--secondary)/0.5)] bg-secondary/5" 
                    : "border-muted/50 hover:border-secondary/50"
                } ${isSecret ? "relative overflow-hidden" : ""}`}
              >
                {isSecret && (
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-gradient-to-r from-accent to-primary">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Secret
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center justify-between gap-2">
                    <span className="truncate">{aura.name}</span>
                    {isEquipped && <Badge variant="default" className="shrink-0">Equipped</Badge>}
                  </CardTitle>
                  <div className="flex justify-center my-4">
                    <div className="relative group">
                      {renderAuraPreview(aura.type)}
                    </div>
                  </div>
                  <CardDescription className="text-sm mb-3 min-h-[40px]">{aura.description}</CardDescription>
                  <div className="text-sm text-muted-foreground space-y-1 min-h-[60px]">
                    {aura.buff.speed && aura.buff.speed !== 1 && (
                      <div className="flex items-center gap-2">
                        <span className="text-primary">⚡</span>
                        <span>+{Math.round((aura.buff.speed - 1) * 100)}% Speed</span>
                      </div>
                    )}
                    {aura.buff.damage && (
                      <div className="flex items-center gap-2">
                        <span className="text-destructive">⚔️</span>
                        <span>+{Math.round((aura.buff.damage - 1) * 100)}% Damage</span>
                      </div>
                    )}
                    {aura.buff.health && (
                      <div className="flex items-center gap-2">
                        <span className="text-red-500">❤️</span>
                        <span>+{Math.round((aura.buff.health - 1) * 100)}% Health</span>
                      </div>
                    )}
                    {aura.buff.attackSpeed && (
                      <div className="flex items-center gap-2">
                        <span className="text-orange-500">🔥</span>
                        <span>+{Math.round((aura.buff.attackSpeed - 1) * 100)}% Attack Speed</span>
                      </div>
                    )}
                    {aura.buff.xpMultiplier && (
                      <div className="flex items-center gap-2">
                        <span className="text-accent">✨</span>
                        <span>+{Math.round((aura.buff.xpMultiplier - 1) * 100)}% XP Gain</span>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2 pt-2">
                  {isSecret && !isPurchased ? (
                    <Button variant="outline" disabled className="w-full">
                      <Lock className="w-4 h-4 mr-2" />
                      Special Unlock
                    </Button>
                  ) : !isPurchased ? (
                    <Button
                      onClick={() => onBuyAura(aura)}
                      disabled={!canAfford}
                      className="w-full transition-all duration-300 hover:shadow-lg"
                    >
                      <Coins className="w-4 h-4 mr-2" />
                      Buy - {aura.price}
                    </Button>
                  ) : isEquipped ? (
                    <Button variant="secondary" disabled className="w-full">
                      ✓ Equipped
                    </Button>
                  ) : (
                    <Button onClick={() => onEquipAura(aura.type)} variant="outline" className="w-full hover:bg-secondary/10">
                      Equip
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </CardContent>
        <div className="p-6 border-t border-secondary/20 bg-gradient-to-r from-background via-secondary/5 to-background">
          <Button onClick={onClose} variant="outline" className="w-full hover:bg-secondary/10">
            Close Shop
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AuraShop;