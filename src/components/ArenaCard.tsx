import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ArenaCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  glowColor: "cyan" | "magenta" | "purple";
}

const ArenaCard = ({ icon: Icon, title, description, glowColor }: ArenaCardProps) => {
  const glowMap = {
    cyan: "var(--shadow-neon-cyan)",
    magenta: "var(--shadow-neon-magenta)",
    purple: "var(--shadow-neon-purple)",
  };

  const borderMap = {
    cyan: "border-primary",
    magenta: "border-secondary",
    purple: "border-accent",
  };

  return (
    <Card 
      className={`relative overflow-hidden backdrop-blur-sm bg-card/50 border-2 ${borderMap[glowColor]} transition-all duration-300 hover:scale-105 group`}
      style={{ 
        boxShadow: glowMap[glowColor],
      }}
    >
      <CardHeader>
        <Icon className={`w-12 h-12 mb-2 ${
          glowColor === "cyan" ? "text-primary" : 
          glowColor === "magenta" ? "text-secondary" : 
          "text-accent"
        } animate-neon-pulse`} />
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardContent>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </Card>
  );
};

export default ArenaCard;
