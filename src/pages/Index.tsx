import NeonGrid from "@/components/NeonGrid";
import GameCanvas from "@/components/game/GameCanvas";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95 text-foreground relative overflow-hidden">
      <NeonGrid />
      
      <div className="relative z-10 py-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 animate-neon-pulse bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            NEON ARENA
          </h1>
          <p className="text-xl text-muted-foreground">
            Survive the waves. Level up. Dominate.
          </p>
        </div>
        
        <div className="flex justify-center">
          <GameCanvas />
        </div>
      </div>
    </div>
  );
};

export default Index;
