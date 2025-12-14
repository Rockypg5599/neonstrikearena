import { Button } from "@/components/ui/button";
import { Play, HelpCircle, ShoppingBag, Sparkles, Coins, Skull, Settings } from "lucide-react";
import { useState, useEffect } from "react";
import DevLogin from "./DevLogin";
import { AuraType } from "@/types/shop";

interface MainMenuProps {
  onStartGame: (hardcore?: boolean) => void;
  onShowHelp: () => void;
  onSecretUnlock: () => void;
  onOpenSkinShop: () => void;
  onOpenAuraShop: () => void;
  onOpenSettings: () => void;
  coins: number;
  hardcoreUnlocked: boolean;
  equippedAura: AuraType;
  onDevModeActivate: () => void;
  onCursedUnlock?: () => void;
}

const MainMenu = ({ onStartGame, onShowHelp, onSecretUnlock, onOpenSkinShop, onOpenAuraShop, onOpenSettings, coins, hardcoreUnlocked, equippedAura, onDevModeActivate, onCursedUnlock }: MainMenuProps) => {
  const [nClicked, setNClicked] = useState(false);
  const [aClicked, setAClicked] = useState(false);
  const [showDevLogin, setShowDevLogin] = useState(false);
  const [secretTyped, setSecretTyped] = useState("");

  // Listen for secret codes typed on main menu
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const newTyped = (secretTyped + e.key.toUpperCase()).slice(-10);
      setSecretTyped(newTyped);
      
      // CURSED unlock - type "CURSED"
      if (newTyped.endsWith("CURSED") && onCursedUnlock) {
        onCursedUnlock();
        setSecretTyped("");
      }
    };

    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [secretTyped, onCursedUnlock]);

  const handleLetterClick = (letter: 'n' | 'a') => {
    if (letter === 'n') {
      setNClicked(true);
    } else if (letter === 'a' && nClicked) {
      setAClicked(true);
    }
  };

  const handleEClick = () => {
    // Check if N and A were clicked first, AND rainbow aura is equipped
    if (nClicked && aClicked && equippedAura === "rainbow") {
      setShowDevLogin(true);
    }
  };
  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-4">
        <h1 className="text-7xl md:text-9xl font-bold animate-neon-pulse bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent select-none">
          <span 
            className="cursor-default"
          >
            <span 
              onClick={() => handleLetterClick('n')} 
              className={nClicked ? "text-red-500 cursor-pointer" : "cursor-pointer hover:opacity-80 transition-opacity"}
            >
              N
            </span>
            <span 
              onClick={handleEClick} 
              className={nClicked && aClicked && equippedAura === "rainbow" ? "cursor-pointer hover:text-green-500 transition-colors" : "cursor-default"}
            >
              E
            </span>ON
          </span>
          <span 
            onDoubleClick={onSecretUnlock}
            className="cursor-default"
          >
            {" "}
          </span>
          <span 
            onClick={() => handleLetterClick('a')} 
            className={aClicked ? "text-red-500 cursor-pointer" : nClicked ? "cursor-pointer hover:opacity-80 transition-opacity" : "cursor-default"}
          >
            A
          </span>RENA
        </h1>
        <p className="text-2xl text-muted-foreground">
          Survive the waves. Level up. Dominate.
        </p>
        <div className="flex items-center justify-center gap-2 text-primary text-xl font-bold">
          <Coins className="w-6 h-6" />
          {coins}
        </div>
      </div>

      <div className="flex flex-col gap-4 w-64">
        <Button
          onClick={() => onStartGame(false)}
          size="lg"
          className="text-xl h-16 gap-3 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
        >
          <Play className="w-6 h-6" />
          Start Game
        </Button>

        {(nClicked && aClicked) && (
          <Button
            onClick={() => onStartGame(true)}
            size="lg"
            className="text-xl h-16 gap-3 bg-gradient-to-r from-red-600 to-red-800 hover:opacity-90 transition-opacity"
          >
            <Skull className="w-6 h-6" />
            Hardcore Mode
          </Button>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={onOpenSkinShop}
            variant="outline"
            size="lg"
            className="text-lg h-16 gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Skins
          </Button>

          <Button
            onClick={onOpenAuraShop}
            variant="outline"
            size="lg"
            className="text-lg h-16 gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Auras
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={onShowHelp}
            variant="outline"
            size="lg"
            className="text-lg h-16 gap-2"
          >
            <HelpCircle className="w-5 h-5" />
            Help
          </Button>

          <Button
            onClick={onOpenSettings}
            variant="outline"
            size="lg"
            className="text-lg h-16 gap-2"
          >
            <Settings className="w-5 h-5" />
            Settings
          </Button>
        </div>
      </div>

      <DevLogin
        isOpen={showDevLogin}
        onClose={() => setShowDevLogin(false)}
        onLoginSuccess={onDevModeActivate}
      />
    </div>
  );
};

export default MainMenu;
