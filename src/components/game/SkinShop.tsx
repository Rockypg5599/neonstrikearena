import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skin, PlayerShape } from "@/types/shop";
import { Coins, Lock, Sparkles } from "lucide-react";

interface SkinShopProps {
  coins: number;
  purchasedSkins: string[];
  equippedSkin: PlayerShape;
  onBuySkin: (skin: Skin) => void;
  onEquipSkin: (shape: PlayerShape) => void;
  onClose: () => void;
}

const SKINS: Skin[] = [
  { id: "circle", name: "Classic Circle", shape: "circle", price: 0, color: "#00ffff", buff: { speed: 1 } },
  { id: "square", name: "Sharp Square", shape: "square", price: 100, color: "#ff00ff", buff: { health: 1.15 } },
  { id: "triangle", name: "Delta Triangle", shape: "triangle", price: 150, color: "#ffff00", buff: { damage: 1.2 } },
  { id: "pentagon", name: "Penta Strike", shape: "pentagon", price: 180, color: "#00ff88", buff: { damage: 1.15, speed: 1.05 } },
  { id: "hexagon", name: "Hex Shield", shape: "hexagon", price: 200, color: "#00ff00", buff: { health: 1.25 } },
  { id: "octagon", name: "Fortress Form", shape: "octagon", price: 280, color: "#88ff00", buff: { health: 1.3 } },
  { id: "star", name: "Shining Star", shape: "star", price: 300, color: "#ff6600", buff: { xpMultiplier: 1.3 } },
  { id: "diamond", name: "Prismatic Diamond", shape: "diamond", price: 400, color: "#ff0088", buff: { attackSpeed: 1.25 } },
  { id: "cross", name: "Holy Cross", shape: "cross", price: 450, color: "#ffffff", buff: { damage: 1.25, health: 1.1 } },
  { id: "crescent", name: "Moon Slice", shape: "crescent", price: 500, color: "#8888ff", buff: { speed: 1.15, xpMultiplier: 1.15 } },
  { id: "gear", name: "Machina Core", shape: "gear", price: 600, color: "#aaaaaa", buff: { attackSpeed: 1.35 } },
  { id: "heart", name: "Eternal Heart", shape: "heart", price: 800, color: "#ff2288", buff: { health: 1.4 } },
  // Secret skins - require special unlocks
  { id: "skull", name: "Death Dealer", shape: "skull", price: 0, color: "#880000", buff: { damage: 1.5, health: 0.8 } },
  { id: "infinity", name: "Infinite Loop", shape: "infinity", price: 0, color: "#00ffff", buff: { xpMultiplier: 2, speed: 1.1 } },
  { id: "phoenix", name: "Rising Phoenix", shape: "phoenix", price: 0, color: "#ff4400", buff: { health: 1.3, damage: 1.3 } },
  { id: "crown", name: "Royal Crown", shape: "crown", price: 0, color: "#ffdd00", buff: { speed: 1.3, damage: 1.3, health: 1.3 } },
];

const SkinShop = ({ coins, purchasedSkins, equippedSkin, onBuySkin, onEquipSkin, onClose }: SkinShopProps) => {
  const renderShapePreview = (shape: PlayerShape, color: string) => {
    const size = 40;
    const centerX = 50;
    const centerY = 50;

    switch (shape) {
      case "circle":
        return (
          <circle cx={centerX} cy={centerY} r={size / 2} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />
        );
      case "square":
        return (
          <rect x={centerX - size / 2} y={centerY - size / 2} width={size} height={size} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />
        );
      case "triangle":
        return (
          <polygon points={`${centerX},${centerY - size / 2} ${centerX + size / 2},${centerY + size / 2} ${centerX - size / 2},${centerY + size / 2}`} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />
        );
      case "pentagon":
        const pent = Array.from({ length: 5 }, (_, i) => {
          const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
          return `${centerX + (size / 2) * Math.cos(angle)},${centerY + (size / 2) * Math.sin(angle)}`;
        }).join(" ");
        return <polygon points={pent} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />;
      case "hexagon":
        const hex = Array.from({ length: 6 }, (_, i) => {
          const angle = (Math.PI / 3) * i;
          return `${centerX + (size / 2) * Math.cos(angle)},${centerY + (size / 2) * Math.sin(angle)}`;
        }).join(" ");
        return <polygon points={hex} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />;
      case "octagon":
        const oct = Array.from({ length: 8 }, (_, i) => {
          const angle = (Math.PI / 4) * i;
          return `${centerX + (size / 2) * Math.cos(angle)},${centerY + (size / 2) * Math.sin(angle)}`;
        }).join(" ");
        return <polygon points={oct} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />;
      case "star":
        const star = Array.from({ length: 10 }, (_, i) => {
          const angle = (Math.PI / 5) * i - Math.PI / 2;
          const radius = i % 2 === 0 ? size / 2 : size / 4;
          return `${centerX + radius * Math.cos(angle)},${centerY + radius * Math.sin(angle)}`;
        }).join(" ");
        return <polygon points={star} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />;
      case "diamond":
        return (
          <polygon points={`${centerX},${centerY - size / 2} ${centerX + size / 3},${centerY} ${centerX},${centerY + size / 2} ${centerX - size / 3},${centerY}`} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />
        );
      case "cross":
        const crossW = size / 3;
        return (
          <g>
            <rect x={centerX - crossW / 2} y={centerY - size / 2} width={crossW} height={size} fill={color} opacity="0.8" />
            <rect x={centerX - size / 2} y={centerY - crossW / 2} width={size} height={crossW} fill={color} opacity="0.8" />
          </g>
        );
      case "crescent":
        return (
          <g>
            <circle cx={centerX} cy={centerY} r={size / 2} fill={color} opacity="0.8" />
            <circle cx={centerX + size / 4} cy={centerY} r={size / 2} fill="hsl(var(--background))" />
          </g>
        );
      case "gear":
        const teeth = 8;
        const outerR = size / 2;
        const innerR = size / 3;
        const gearPoints = Array.from({ length: teeth * 2 }, (_, i) => {
          const angle = (Math.PI * 2 / (teeth * 2)) * i;
          const r = i % 2 === 0 ? outerR : innerR;
          return `${centerX + r * Math.cos(angle)},${centerY + r * Math.sin(angle)}`;
        }).join(" ");
        return (
          <g>
            <polygon points={gearPoints} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />
            <circle cx={centerX} cy={centerY} r={size / 6} fill="hsl(var(--background))" />
          </g>
        );
      case "heart":
        return (
          <path
            d={`M ${centerX},${centerY + size / 4} 
                C ${centerX},${centerY - size / 8} ${centerX - size / 2},${centerY - size / 2} ${centerX - size / 4},${centerY - size / 4}
                C ${centerX - size / 8},${centerY - size / 3} ${centerX},${centerY - size / 6} ${centerX},${centerY}
                C ${centerX},${centerY - size / 6} ${centerX + size / 8},${centerY - size / 3} ${centerX + size / 4},${centerY - size / 4}
                C ${centerX + size / 2},${centerY - size / 2} ${centerX},${centerY - size / 8} ${centerX},${centerY + size / 4} Z`}
            fill={color}
            stroke={color}
            strokeWidth="2"
            opacity="0.8"
          />
        );
      case "skull":
        return (
          <g>
            <circle cx={centerX} cy={centerY - size / 8} r={size / 2.5} fill={color} opacity="0.8" />
            <rect x={centerX - size / 4} y={centerY + size / 8} width={size / 2} height={size / 4} rx="2" fill={color} opacity="0.8" />
            <circle cx={centerX - size / 6} cy={centerY - size / 6} r={size / 8} fill="hsl(var(--background))" />
            <circle cx={centerX + size / 6} cy={centerY - size / 6} r={size / 8} fill="hsl(var(--background))" />
            <polygon points={`${centerX},${centerY + size / 12} ${centerX - size / 12},${centerY + size / 6} ${centerX + size / 12},${centerY + size / 6}`} fill="hsl(var(--background))" />
          </g>
        );
      case "infinity":
        return (
          <path
            d={`M ${centerX},${centerY} 
                C ${centerX - size / 4},${centerY - size / 3} ${centerX - size / 2},${centerY - size / 3} ${centerX - size / 2},${centerY}
                C ${centerX - size / 2},${centerY + size / 3} ${centerX - size / 4},${centerY + size / 3} ${centerX},${centerY}
                C ${centerX + size / 4},${centerY - size / 3} ${centerX + size / 2},${centerY - size / 3} ${centerX + size / 2},${centerY}
                C ${centerX + size / 2},${centerY + size / 3} ${centerX + size / 4},${centerY + size / 3} ${centerX},${centerY}`}
            fill="none"
            stroke={color}
            strokeWidth="6"
            opacity="0.8"
          />
        );
      case "phoenix":
        return (
          <g>
            <polygon 
              points={`${centerX},${centerY - size / 2} ${centerX + size / 3},${centerY} ${centerX + size / 5},${centerY + size / 2} ${centerX - size / 5},${centerY + size / 2} ${centerX - size / 3},${centerY}`} 
              fill={color} 
              opacity="0.8" 
            />
            <polygon 
              points={`${centerX - size / 3},${centerY - size / 6} ${centerX - size / 2},${centerY - size / 3} ${centerX - size / 4},${centerY}`} 
              fill={color} 
              opacity="0.6" 
            />
            <polygon 
              points={`${centerX + size / 3},${centerY - size / 6} ${centerX + size / 2},${centerY - size / 3} ${centerX + size / 4},${centerY}`} 
              fill={color} 
              opacity="0.6" 
            />
          </g>
        );
      case "crown":
        return (
          <g>
            <polygon 
              points={`${centerX - size / 2},${centerY + size / 4} ${centerX - size / 2},${centerY - size / 6} ${centerX - size / 4},${centerY} ${centerX},${centerY - size / 2} ${centerX + size / 4},${centerY} ${centerX + size / 2},${centerY - size / 6} ${centerX + size / 2},${centerY + size / 4}`} 
              fill={color} 
              opacity="0.8" 
            />
            <circle cx={centerX - size / 4} cy={centerY - size / 6} r={size / 12} fill={color} />
            <circle cx={centerX} cy={centerY - size / 2.5} r={size / 10} fill={color} />
            <circle cx={centerX + size / 4} cy={centerY - size / 6} r={size / 12} fill={color} />
          </g>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-auto border-2 border-primary shadow-[0_0_30px_hsl(var(--primary)/0.3)] animate-scale-in">
        <CardHeader className="border-b border-primary/20 bg-gradient-to-r from-background via-primary/5 to-background">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-neon-pulse flex items-center gap-2">
                <Sparkles className="w-8 h-8 text-primary" />
                Skin Shop
              </CardTitle>
              <CardDescription className="text-lg mt-1">Transform into the ultimate fighter</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold text-primary bg-card/50 px-4 py-2 rounded-lg border border-primary/30">
              <Coins className="w-8 h-8 animate-neon-pulse" />
              {coins}
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6">
          {SKINS.filter((skin) => {
            const isSecretSkin = ["skull", "infinity", "phoenix", "crown"].includes(skin.id);
            return !isSecretSkin || purchasedSkins.includes(skin.id);
          }).map((skin) => {
            const isPurchased = purchasedSkins.includes(skin.id);
            const isEquipped = equippedSkin === skin.shape;
            const canAfford = coins >= skin.price;
            const isSecret = skin.price === 0 && skin.id !== "circle";

            return (
              <Card 
                key={skin.id} 
                className={`border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  isEquipped 
                    ? "border-primary shadow-[0_0_20px_hsl(var(--primary)/0.5)] bg-primary/5" 
                    : "border-muted/50 hover:border-primary/50"
                } ${isSecret ? "relative overflow-hidden" : ""}`}
              >
                {isSecret && (
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-gradient-to-r from-accent to-secondary">
                      <Lock className="w-3 h-3 mr-1" />
                      Secret
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center justify-between">
                    {skin.name}
                    {isEquipped && <Badge variant="default" className="ml-2">Equipped</Badge>}
                  </CardTitle>
                  <div className="flex justify-center my-6">
                    <div className="relative group">
                      <svg width="120" height="120" viewBox="0 0 100 100" className="drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300">
                        <defs>
                          <filter id={`glow-${skin.id}`}>
                            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                            <feMerge>
                              <feMergeNode in="coloredBlur"/>
                              <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                          </filter>
                        </defs>
                        <g filter={`url(#glow-${skin.id})`}>
                          {renderShapePreview(skin.shape, skin.color)}
                        </g>
                      </svg>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1 min-h-[60px]">
                    {skin.buff.speed && skin.buff.speed !== 1 && (
                      <div className="flex items-center gap-2">
                        <span className="text-primary">⚡</span>
                        <span>+{Math.round((skin.buff.speed - 1) * 100)}% Speed</span>
                      </div>
                    )}
                    {skin.buff.damage && (
                      <div className="flex items-center gap-2">
                        <span className="text-destructive">⚔️</span>
                        <span>+{Math.round((skin.buff.damage - 1) * 100)}% Damage</span>
                      </div>
                    )}
                    {skin.buff.health && (
                      <div className="flex items-center gap-2">
                        <span className="text-red-500">❤️</span>
                        <span>+{Math.round((skin.buff.health - 1) * 100)}% Health</span>
                      </div>
                    )}
                    {skin.buff.attackSpeed && (
                      <div className="flex items-center gap-2">
                        <span className="text-orange-500">🔥</span>
                        <span>+{Math.round((skin.buff.attackSpeed - 1) * 100)}% Attack Speed</span>
                      </div>
                    )}
                    {skin.buff.xpMultiplier && (
                      <div className="flex items-center gap-2">
                        <span className="text-accent">✨</span>
                        <span>+{Math.round((skin.buff.xpMultiplier - 1) * 100)}% XP Gain</span>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2 pt-2">
                  {!isPurchased ? (
                    <Button
                      onClick={() => onBuySkin(skin)}
                      disabled={!canAfford}
                      className="w-full transition-all duration-300 hover:shadow-lg"
                    >
                      <Coins className="w-4 h-4 mr-2" />
                      Buy - {skin.price}
                    </Button>
                  ) : isEquipped ? (
                    <Button variant="secondary" disabled className="w-full">
                      ✓ Equipped
                    </Button>
                  ) : (
                    <Button onClick={() => onEquipSkin(skin.shape)} variant="outline" className="w-full hover:bg-primary/10">
                      Equip
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </CardContent>
        <div className="p-6 border-t border-primary/20 bg-gradient-to-r from-background via-primary/5 to-background">
          <Button onClick={onClose} variant="outline" className="w-full hover:bg-primary/10">
            Close Shop
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default SkinShop;