import NeonGrid from "@/components/NeonGrid";
import ArenaCard from "@/components/ArenaCard";
import { Button } from "@/components/ui/button";
import { Zap, Gamepad2, Trophy, Users } from "lucide-react";
import heroImage from "@/assets/neon-arena-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95 text-foreground relative overflow-hidden">
      <NeonGrid />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Neon Arena" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        </div>
        
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <h1 className="text-7xl md:text-9xl font-bold mb-6 animate-neon-pulse bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            NEON ARENA
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto">
            Enter the cyberpunk battleground where legends are forged in electric light
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 animate-glow"
              style={{ boxShadow: "var(--shadow-neon-cyan)" }}
            >
              <Zap className="mr-2" />
              Enter Arena
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 border-2 border-secondary text-secondary hover:bg-secondary/10"
              style={{ boxShadow: "var(--shadow-neon-magenta)" }}
            >
              <Users className="mr-2" />
              Join Community
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Arena Features
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ArenaCard
              icon={Gamepad2}
              title="Real-Time Combat"
              description="Experience lightning-fast battles with zero latency in our optimized arena"
              glowColor="cyan"
            />
            <ArenaCard
              icon={Trophy}
              title="Ranked Matches"
              description="Climb the leaderboard and prove your skills against the best players"
              glowColor="magenta"
            />
            <ArenaCard
              icon={Zap}
              title="Power-Ups"
              description="Unlock devastating abilities and customize your fighting style"
              glowColor="purple"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-2">
              <div className="text-6xl font-bold text-primary animate-neon-pulse">1M+</div>
              <div className="text-xl text-muted-foreground">Active Players</div>
            </div>
            <div className="space-y-2">
              <div className="text-6xl font-bold text-secondary animate-neon-pulse">24/7</div>
              <div className="text-xl text-muted-foreground">Arena Availability</div>
            </div>
            <div className="space-y-2">
              <div className="text-6xl font-bold text-accent animate-neon-pulse">∞</div>
              <div className="text-xl text-muted-foreground">Possibilities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>© 2025 Neon Arena. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
