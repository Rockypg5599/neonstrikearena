import { Player, Enemy, Projectile, Position, Upgrade } from "@/types/game";

export const calculateDistance = (a: Position, b: Position): number => {
  return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
};

export const calculateAngle = (from: Position, to: Position): number => {
  return Math.atan2(to.y - from.y, to.x - from.x);
};

export const checkCollision = (a: { x: number; y: number; radius: number }, b: { x: number; y: number; radius: number }): boolean => {
  const distance = calculateDistance(a, b);
  return distance < a.radius + b.radius;
};

export const moveTowards = (from: Position, to: Position, speed: number): Position => {
  const angle = calculateAngle(from, to);
  return {
    x: from.x + Math.cos(angle) * speed,
    y: from.y + Math.sin(angle) * speed,
  };
};

export const createUpgrades = (): Upgrade[] => [
  {
    id: "damage",
    name: "Increased Damage",
    description: "+25% damage",
    icon: "⚔️",
    apply: (player) => ({ ...player, damage: player.damage * 1.25 }),
  },
  {
    id: "speed",
    name: "Movement Speed",
    description: "+20% movement speed",
    icon: "⚡",
    apply: (player) => ({ ...player, speed: player.speed * 1.2 }),
  },
  {
    id: "health",
    name: "Max Health",
    description: "+50 max health and heal to full",
    icon: "❤️",
    apply: (player) => ({ 
      ...player, 
      maxHealth: player.maxHealth + 50,
      health: player.maxHealth + 50
    }),
  },
  {
    id: "attackSpeed",
    name: "Attack Speed",
    description: "+30% attack speed",
    icon: "🔥",
    apply: (player) => ({ ...player, attackSpeed: player.attackSpeed * 1.3 }),
  },
  {
    id: "range",
    name: "Attack Range",
    description: "+40% attack range",
    icon: "🎯",
    apply: (player) => ({ ...player, attackRange: player.attackRange * 1.4 }),
  },
];

export const getRandomUpgrades = (count: number = 3): Upgrade[] => {
  const allUpgrades = createUpgrades();
  const shuffled = [...allUpgrades].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, allUpgrades.length));
};
