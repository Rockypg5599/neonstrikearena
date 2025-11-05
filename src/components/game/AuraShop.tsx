import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Aura, AuraType } from "@/types/shop";
import { Coins, Lock } from "lucide-react";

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
  { id: "rainbow", name: "Rainbow Soul", type: "rainbow", price: 0, description: "Secret unlock only", buff: { xpMultiplier: 1.5 } },
  { id: "god", name: "Divine Power", type: "god", price: 0, description: "God Mode exclusive", buff: { speed: 1.5, damage: 1.5, health: 1.5 } },
  { id: "hardcore", name: "Hardcore Champion", type: "hardcore", price: 0, description: "Survive 100 waves in Hardcore", buff: { damage: 1.3, xpMultiplier: 1.25 } },
];

const AuraShop = ({ coins, purchasedAuras, equippedAura, onBuyAura, onEquipAura, onClose }: AuraShopProps) => {
  const renderAuraPreview = (type: AuraType) => {
    const colors: Record<AuraType, string> = {
      none: "transparent",
      blue: "#00ffff",
      purple: "#ff00ff",
      fire: "#ff6600",
      ice: "#00ffff",
      lightning: "#ffff00",
      rainbow: "url(#rainbow-gradient)",
      god: "url(#god-gradient)",
      hardcore: "url(#hardcore-gradient)",
    };

    return (
      <svg width="100" height="100" viewBox="0 0 100 100">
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
        </defs>
        <circle cx="50" cy="50" r="20" fill="#333" />
        {type !== "none" && (
          <>
            <circle cx="50" cy="50" r="35" fill="none" stroke={colors[type]} strokeWidth="3" opacity="0.6" />
            <circle cx="50" cy="50" r="42" fill="none" stroke={colors[type]} strokeWidth="2" opacity="0.3" />
          </>
        )}
      </svg>
    );
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto border-2 border-secondary">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-3xl font-bold text-secondary">Aura Shop</CardTitle>
              <CardDescription className="text-lg">Emanate your power</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold text-secondary">
              <Coins className="w-8 h-8" />
              {coins}
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AURAS.filter((aura) => {
            const isSecretAura = aura.type === "rainbow" || aura.type === "god" || aura.type === "hardcore";
            return !isSecretAura || purchasedAuras.includes(aura.id);
          }).map((aura) => {
            const isPurchased = purchasedAuras.includes(aura.id);
            const isEquipped = equippedAura === aura.type;
            const canAfford = coins >= aura.price;
            const isLocked = false;

            return (
              <Card key={aura.id} className={`border-2 ${isEquipped ? "border-secondary shadow-neon-magenta" : "border-muted"}`}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {aura.name}
                    {isLocked && <Lock className="w-4 h-4" />}
                  </CardTitle>
                  <div className="flex justify-center my-4">
                    {renderAuraPreview(aura.type)}
                  </div>
                  <CardDescription className="text-sm mb-2">{aura.description}</CardDescription>
                  <div className="text-sm text-muted-foreground space-y-1">
                    {aura.buff.speed && aura.buff.speed !== 1 && (
                      <div>⚡ +{Math.round((aura.buff.speed - 1) * 100)}% Speed</div>
                    )}
                    {aura.buff.damage && (
                      <div>⚔️ +{Math.round((aura.buff.damage - 1) * 100)}% Damage</div>
                    )}
                    {aura.buff.health && (
                      <div>❤️ +{Math.round((aura.buff.health - 1) * 100)}% Health</div>
                    )}
                    {aura.buff.attackSpeed && (
                      <div>🔥 +{Math.round((aura.buff.attackSpeed - 1) * 100)}% Attack Speed</div>
                    )}
                    {aura.buff.xpMultiplier && (
                      <div>✨ +{Math.round((aura.buff.xpMultiplier - 1) * 100)}% XP Gain</div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {isLocked ? (
                    <Button variant="outline" disabled className="w-full">
                      <Lock className="w-4 h-4 mr-2" />
                      Special Unlock
                    </Button>
                  ) : !isPurchased ? (
                    <Button
                      onClick={() => onBuyAura(aura)}
                      disabled={!canAfford}
                      className="w-full"
                    >
                      <Coins className="w-4 h-4 mr-2" />
                      Buy - {aura.price}
                    </Button>
                  ) : isEquipped ? (
                    <Button variant="secondary" disabled className="w-full">
                      Equipped
                    </Button>
                  ) : (
                    <Button onClick={() => onEquipAura(aura.type)} className="w-full">
                      Equip
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </CardContent>
        <div className="p-6">
          <Button onClick={onClose} variant="outline" className="w-full">
            Close Shop
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AuraShop;
