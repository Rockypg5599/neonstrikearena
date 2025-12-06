import { useState, useEffect } from "react";
import NeonGrid from "@/components/NeonGrid";
import GameCanvas from "@/components/game/GameCanvas";
import MainMenu from "@/components/game/MainMenu";
import HelpMenu from "@/components/game/HelpMenu";
import SkinShop from "@/components/game/SkinShop";
import AuraShop from "@/components/game/AuraShop";
import SettingsMenu, { GameSettings } from "@/components/game/SettingsMenu";
import { useToast } from "@/hooks/use-toast";
import { ShopState, Skin, Aura, PlayerShape, AuraType } from "@/types/shop";

type GameState = "menu" | "playing" | "help" | "skinShop" | "auraShop" | "settings";

const Index = () => {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [secretSkinUnlocked, setSecretSkinUnlocked] = useState(false);
  const [hardcoreUnlocked, setHardcoreUnlocked] = useState(false);
  const [isHardcoreMode, setIsHardcoreMode] = useState(false);
  const [devModeActive, setDevModeActive] = useState(false);
  const [shopState, setShopState] = useState<ShopState>({
    coins: 0,
    purchasedSkins: ["circle"],
    purchasedAuras: ["none"],
    equippedSkin: "circle",
    equippedAura: "none",
  });
  
  // Load settings from localStorage or use defaults
  const [settings, setSettings] = useState<GameSettings>(() => {
    const saved = localStorage.getItem("gameSettings");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // If parsing fails, return defaults
      }
    }
    return {
      soundEnabled: true,
      musicEnabled: true,
      soundVolume: 70,
      musicVolume: 50,
      showFPS: false,
      particleEffects: true,
      screenShake: true,
      touchSensitivity: 1,
    };
  });
  
  const { toast } = useToast();

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("gameSettings", JSON.stringify(settings));
  }, [settings]);

  const handleStartGame = (hardcore: boolean = false) => {
    setIsHardcoreMode(hardcore);
    setGameState("playing");
  };

  const handleShowHelp = () => {
    setGameState("help");
  };

  const handleCloseHelp = () => {
    setGameState("menu");
  };

  const handleBackToMenu = () => {
    setGameState("menu");
  };

  const handleSecretUnlock = () => {
    if (!secretSkinUnlocked) {
      setSecretSkinUnlocked(true);
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "rainbow"],
      }));
      toast({
        title: "🌟 Secret Unlocked!",
        description: "Rainbow Aura unlocked!",
      });
    }
  };

  const handleCoinsEarned = (amount: number) => {
    setShopState(prev => ({ ...prev, coins: prev.coins + amount }));
  };

  const handleBuySkin = (skin: Skin) => {
    if (shopState.coins >= skin.price && !shopState.purchasedSkins.includes(skin.id)) {
      setShopState(prev => ({
        ...prev,
        coins: prev.coins - skin.price,
        purchasedSkins: [...prev.purchasedSkins, skin.id],
        equippedSkin: skin.shape,
      }));
      toast({
        title: "Skin Purchased!",
        description: `${skin.name} equipped!`,
      });
    }
  };

  const handleBuyAura = (aura: Aura) => {
    if (shopState.coins >= aura.price && !shopState.purchasedAuras.includes(aura.id)) {
      setShopState(prev => ({
        ...prev,
        coins: prev.coins - aura.price,
        purchasedAuras: [...prev.purchasedAuras, aura.id],
        equippedAura: aura.type,
      }));
      toast({
        title: "Aura Purchased!",
        description: `${aura.name} equipped!`,
      });
    }
  };

  const handleEquipSkin = (shape: PlayerShape) => {
    setShopState(prev => ({ ...prev, equippedSkin: shape }));
    toast({ description: "Skin equipped!" });
  };

  const handleEquipAura = (type: AuraType) => {
    setShopState(prev => ({ ...prev, equippedAura: type }));
    toast({ description: "Aura equipped!" });
  };

  const handleHardcoreAuraUnlock = () => {
    if (!hardcoreUnlocked) {
      setHardcoreUnlocked(true);
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "hardcore"],
      }));
      toast({
        title: "💀 Hardcore Champion!",
        description: "Hardcore Aura unlocked!",
      });
    }
  };

  const handleGodAuraUnlock = () => {
    setShopState(prev => (
      prev.purchasedAuras.includes("god")
        ? prev
        : { ...prev, purchasedAuras: [...prev.purchasedAuras, "god"] }
    ));
    toast({ title: "✨ Divine Power!", description: "God Aura unlocked!" });
  };

  const handleDevModeActivate = () => {
    setDevModeActive(true);
    setHardcoreUnlocked(true);
    const allSkins = ["circle", "square", "triangle", "hexagon", "star", "diamond", "pentagon", "octagon", "cross", "crescent", "gear", "heart"];
    const allAuras = ["none", "blue", "purple", "fire", "ice", "lightning", "rainbow", "god", "hardcore", "shadow", "cosmic", "toxic", "holy", "blood", "storm", "void", "celestial", "cursed"];
    
    setShopState(prev => ({ 
      ...prev, 
      coins: prev.coins + 10000,
      purchasedSkins: allSkins,
      purchasedAuras: allAuras,
    }));
    toast({
      title: "🔥 Developer Mode Active",
      description: "All features unlocked + 10,000 coins + Dev Menu enabled!",
    });
  };

  const handleUnlockAll = () => {
    const allSkins = ["circle", "square", "triangle", "hexagon", "star", "diamond", "pentagon", "octagon", "cross", "crescent", "gear", "heart"];
    const allAuras = ["none", "blue", "purple", "fire", "ice", "lightning", "rainbow", "god", "hardcore", "shadow", "cosmic", "toxic", "holy", "blood", "storm", "void", "celestial", "cursed"];
    
    setSecretSkinUnlocked(true);
    setHardcoreUnlocked(true);
    setShopState(prev => ({ 
      ...prev, 
      purchasedSkins: allSkins,
      purchasedAuras: allAuras,
    }));
    toast({
      title: "✨ All Unlocked!",
      description: "All skins and auras have been unlocked!",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95 text-foreground relative overflow-hidden">
      <NeonGrid />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen py-8 px-4">
        {gameState === "menu" && (
          <MainMenu 
            onStartGame={handleStartGame} 
            onShowHelp={handleShowHelp} 
            onSecretUnlock={handleSecretUnlock}
            onOpenSkinShop={() => setGameState("skinShop")}
            onOpenAuraShop={() => setGameState("auraShop")}
            onOpenSettings={() => setGameState("settings")}
            coins={shopState.coins}
            hardcoreUnlocked={hardcoreUnlocked}
            equippedAura={shopState.equippedAura}
            onDevModeActivate={handleDevModeActivate}
          />
        )}
        
        {gameState === "playing" && (
          <div className="flex flex-col items-center gap-6">
            <GameCanvas 
              onBackToMenu={handleBackToMenu} 
              secretSkin={secretSkinUnlocked}
              onCoinsEarned={handleCoinsEarned}
              equippedSkin={shopState.equippedSkin}
              equippedAura={shopState.equippedAura}
              isHardcoreMode={isHardcoreMode}
              onHardcoreAuraUnlock={handleHardcoreAuraUnlock}
              onGodAuraUnlock={handleGodAuraUnlock}
              devModeActive={devModeActive}
              onUnlockAll={handleUnlockAll}
            />
          </div>
        )}

        {gameState === "help" && (
          <HelpMenu onClose={handleCloseHelp} />
        )}

        {gameState === "skinShop" && (
          <SkinShop
            coins={shopState.coins}
            purchasedSkins={shopState.purchasedSkins}
            equippedSkin={shopState.equippedSkin}
            onBuySkin={handleBuySkin}
            onEquipSkin={handleEquipSkin}
            onClose={() => setGameState("menu")}
          />
        )}

        {gameState === "auraShop" && (
          <AuraShop
            coins={shopState.coins}
            purchasedAuras={shopState.purchasedAuras}
            equippedAura={shopState.equippedAura}
            onBuyAura={handleBuyAura}
            onEquipAura={handleEquipAura}
            onClose={() => setGameState("menu")}
          />
        )}

        {gameState === "settings" && (
          <SettingsMenu
            settings={settings}
            onSettingsChange={setSettings}
            onClose={() => setGameState("menu")}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
