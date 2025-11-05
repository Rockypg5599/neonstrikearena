import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skin, PlayerShape } from "@/types/shop";
import { Coins } from "lucide-react";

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
  { id: "hexagon", name: "Hex Shield", shape: "hexagon", price: 200, color: "#00ff00", buff: { health: 1.25 } },
  { id: "star", name: "Shining Star", shape: "star", price: 300, color: "#ff6600", buff: { xpMultiplier: 1.3 } },
  { id: "diamond", name: "Prismatic Diamond", shape: "diamond", price: 400, color: "#ff0088", buff: { attackSpeed: 1.25 } },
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
      case "hexagon":
        const hex = Array.from({ length: 6 }, (_, i) => {
          const angle = (Math.PI / 3) * i;
          return `${centerX + (size / 2) * Math.cos(angle)},${centerY + (size / 2) * Math.sin(angle)}`;
        }).join(" ");
        return <polygon points={hex} fill={color} stroke={color} strokeWidth="2" opacity="0.8" />;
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
    }
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto border-2 border-primary">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-3xl font-bold text-primary">Skin Shop</CardTitle>
              <CardDescription className="text-lg">Choose your battle form</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold text-primary">
              <Coins className="w-8 h-8" />
              {coins}
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKINS.map((skin) => {
            const isPurchased = purchasedSkins.includes(skin.id);
            const isEquipped = equippedSkin === skin.shape;
            const canAfford = coins >= skin.price;

            return (
              <Card key={skin.id} className={`border-2 ${isEquipped ? "border-primary shadow-neon-cyan" : "border-muted"}`}>
                <CardHeader>
                  <CardTitle className="text-lg">{skin.name}</CardTitle>
                  <div className="flex justify-center my-4">
                    <svg width="100" height="100" viewBox="0 0 100 100">
                      {renderShapePreview(skin.shape, skin.color)}
                    </svg>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    {skin.buff.speed && skin.buff.speed !== 1 && (
                      <div>⚡ +{Math.round((skin.buff.speed - 1) * 100)}% Speed</div>
                    )}
                    {skin.buff.damage && (
                      <div>⚔️ +{Math.round((skin.buff.damage - 1) * 100)}% Damage</div>
                    )}
                    {skin.buff.health && (
                      <div>❤️ +{Math.round((skin.buff.health - 1) * 100)}% Health</div>
                    )}
                    {skin.buff.attackSpeed && (
                      <div>🔥 +{Math.round((skin.buff.attackSpeed - 1) * 100)}% Attack Speed</div>
                    )}
                    {skin.buff.xpMultiplier && (
                      <div>✨ +{Math.round((skin.buff.xpMultiplier - 1) * 100)}% XP Gain</div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {!isPurchased ? (
                    <Button
                      onClick={() => onBuySkin(skin)}
                      disabled={!canAfford}
                      className="w-full"
                    >
                      <Coins className="w-4 h-4 mr-2" />
                      Buy - {skin.price}
                    </Button>
                  ) : isEquipped ? (
                    <Button variant="secondary" disabled className="w-full">
                      Equipped
                    </Button>
                  ) : (
                    <Button onClick={() => onEquipSkin(skin.shape)} className="w-full">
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

export default SkinShop;
