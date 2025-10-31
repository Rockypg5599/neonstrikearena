import { useState } from "react";
import NeonGrid from "@/components/NeonGrid";
import GameCanvas from "@/components/game/GameCanvas";
import MainMenu from "@/components/game/MainMenu";
import HelpMenu from "@/components/game/HelpMenu";

type GameState = "menu" | "playing" | "help";

const Index = () => {
  const [gameState, setGameState] = useState<GameState>("menu");

  const handleStartGame = () => {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95 text-foreground relative overflow-hidden">
      <NeonGrid />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen py-8 px-4">
        {gameState === "menu" && (
          <MainMenu onStartGame={handleStartGame} onShowHelp={handleShowHelp} />
        )}
        
        {gameState === "playing" && (
          <div className="flex flex-col items-center gap-6">
            <GameCanvas onBackToMenu={handleBackToMenu} />
          </div>
        )}

        {gameState === "help" && (
          <HelpMenu onClose={handleCloseHelp} />
        )}
      </div>
    </div>
  );
};

export default Index;
