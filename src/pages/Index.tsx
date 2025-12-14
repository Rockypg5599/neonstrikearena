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
  
  // Achievement tracking for secret unlocks
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem("gameStats");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return { deaths: 0, totalKills: 0, lowHpSurvives: 0, maxLevel: 0 };
      }
    }
    return { deaths: 0, totalKills: 0, lowHpSurvives: 0, maxLevel: 0 };
  });
  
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

  // Save stats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("gameStats", JSON.stringify(stats));
  }, [stats]);

  // Check for achievement-based unlocks
  const checkAchievementUnlocks = (newStats: typeof stats) => {
    // Glitch aura - Die 50 times
    if (newStats.deaths >= 50 && !shopState.purchasedAuras.includes("glitch")) {
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "glitch"],
      }));
      toast({
        title: "🔧 Glitch Matrix Unlocked!",
        description: "Die 50 times - You've earned the Glitch aura!",
      });
    }
    
    // Phoenix aura - Kill 1000 enemies
    if (newStats.totalKills >= 1000 && !shopState.purchasedAuras.includes("phoenix")) {
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "phoenix"],
        purchasedSkins: [...prev.purchasedSkins, "phoenix"],
      }));
      toast({
        title: "🔥 Phoenix Rising!",
        description: "Kill 1000 enemies - Phoenix skin & aura unlocked!",
      });
    }
    
    // Necro aura - Survive with 1 HP 10 times
    if (newStats.lowHpSurvives >= 10 && !shopState.purchasedAuras.includes("necro")) {
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "necro"],
        purchasedSkins: [...prev.purchasedSkins, "skull"],
      }));
      toast({
        title: "💀 Necromancer Awakens!",
        description: "Survive with 1 HP 10 times - Skull skin & Necro aura unlocked!",
      });
    }
    
    // Eternal aura - Reach level 50
    if (newStats.maxLevel >= 50 && !shopState.purchasedAuras.includes("eternal")) {
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "eternal"],
        purchasedSkins: [...prev.purchasedSkins, "infinity"],
      }));
      toast({
        title: "♾️ Eternal Guardian!",
        description: "Reach level 50 - Infinity skin & Eternal aura unlocked!",
      });
    }
    
    // Crown skin - Reach level 100
    if (newStats.maxLevel >= 100 && !shopState.purchasedSkins.includes("crown")) {
      setShopState(prev => ({
        ...prev,
        purchasedSkins: [...prev.purchasedSkins, "crown"],
      }));
      toast({
        title: "👑 Royal Achievement!",
        description: "Reach level 100 - Crown skin unlocked!",
      });
    }
  };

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

  const handleCursedUnlock = () => {
    if (!shopState.purchasedAuras.includes("cursed")) {
      setShopState(prev => ({
        ...prev,
        purchasedAuras: [...prev.purchasedAuras, "cursed"],
      }));
      toast({
        title: "🔮 Cursed Ascension!",
        description: "You typed the forbidden word... Cursed aura unlocked!",
      });
    }
  };

  const handleGameEnd = (kills: number, level: number, survivedLowHp: boolean) => {
    const newStats = {
      deaths: stats.deaths + 1,
      totalKills: stats.totalKills + kills,
      lowHpSurvives: survivedLowHp ? stats.lowHpSurvives + 1 : stats.lowHpSurvives,
      maxLevel: Math.max(stats.maxLevel, level),
    };
    setStats(newStats);
    checkAchievementUnlocks(newStats);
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
    const allSkins = ["circle", "square", "triangle", "hexagon", "star", "diamond", "pentagon", "octagon", "cross", "crescent", "gear", "heart", "skull", "infinity", "phoenix", "crown"];
    const allAuras = ["none", "blue", "purple", "fire", "ice", "lightning", "rainbow", "god", "hardcore", "shadow", "cosmic", "toxic", "holy", "blood", "storm", "void", "celestial", "cursed", "glitch", "eternal", "phoenix", "necro"];
    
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
    const allSkins = ["circle", "square", "triangle", "hexagon", "star", "diamond", "pentagon", "octagon", "cross", "crescent", "gear", "heart", "skull", "infinity", "phoenix", "crown"];
    const allAuras = ["none", "blue", "purple", "fire", "ice", "lightning", "rainbow", "god", "hardcore", "shadow", "cosmic", "toxic", "holy", "blood", "storm", "void", "celestial", "cursed", "glitch", "eternal", "phoenix", "necro"];
    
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
            onCursedUnlock={handleCursedUnlock}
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
              onGameEnd={handleGameEnd}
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
