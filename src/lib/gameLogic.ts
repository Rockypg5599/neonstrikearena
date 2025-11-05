import { Player, Enemy, Projectile, Position, Upgrade } from "@/types/game";

export interface EnemyType {
  type: "basic" | "fast" | "tank" | "elite" | "shooter" | "sniper" | "boss";
  color: string;
  radiusMultiplier: number;
  healthMultiplier: number;
  speedMultiplier: number;
  damageMultiplier: number;
  xpMultiplier: number;
  spawnWeight: number;
  isShooter?: boolean;
  shootRange?: number;
  shootSpeed?: number;
  shootCooldown?: number;
  isBoss?: boolean;
}

export const ENEMY_TYPES: EnemyType[] = [
  {
    type: "basic",
    color: "#ff00ff", // Magenta
    radiusMultiplier: 1,
    healthMultiplier: 1,
    speedMultiplier: 1,
    damageMultiplier: 1,
    xpMultiplier: 1,
    spawnWeight: 50,
  },
  {
    type: "fast",
    color: "#00ffff", // Cyan
    radiusMultiplier: 0.8,
    healthMultiplier: 0.6,
    speedMultiplier: 1.8,
    damageMultiplier: 0.8,
    xpMultiplier: 1.3,
    spawnWeight: 25,
  },
  {
    type: "tank",
    color: "#ff0000", // Red
    radiusMultiplier: 1.5,
    healthMultiplier: 3,
    speedMultiplier: 0.5,
    damageMultiplier: 1.5,
    xpMultiplier: 2,
    spawnWeight: 15,
  },
  {
    type: "elite",
    color: "#ffff00", // Yellow
    radiusMultiplier: 1.2,
    healthMultiplier: 2,
    speedMultiplier: 1.3,
    damageMultiplier: 2,
    xpMultiplier: 3,
    spawnWeight: 10,
  },
  {
    type: "shooter",
    color: "#00ff00", // Green
    radiusMultiplier: 0.9,
    healthMultiplier: 0.8,
    speedMultiplier: 0.7,
    damageMultiplier: 1.2,
    xpMultiplier: 1.5,
    spawnWeight: 20,
    isShooter: true,
    shootRange: 300,
    shootSpeed: 6,
    shootCooldown: 2000,
  },
  {
    type: "sniper",
    color: "#ff6600", // Orange
    radiusMultiplier: 0.7,
    healthMultiplier: 0.5,
    speedMultiplier: 0.4,
    damageMultiplier: 2.5,
    xpMultiplier: 2.5,
    spawnWeight: 8,
    isShooter: true,
    shootRange: 450,
    shootSpeed: 10,
    shootCooldown: 3000,
  },
  {
    type: "boss",
    color: "#9900ff", // Purple
    radiusMultiplier: 3,
    healthMultiplier: 20,
    speedMultiplier: 0.6,
    damageMultiplier: 3,
    xpMultiplier: 10,
    spawnWeight: 0, // Bosses don't spawn randomly
    isShooter: true,
    shootRange: 400,
    shootSpeed: 8,
    shootCooldown: 1000,
    isBoss: true,
  },
];

export const getRandomEnemyType = (wave: number = 1): EnemyType => {
  // Filter enemy types based on wave progression
  const availableTypes = ENEMY_TYPES.filter(type => {
    if (type.type === "boss") return false; // Never spawn boss randomly
    if (wave === 1) return type.type === "basic"; // Wave 1: only basic
    if (wave === 2) return type.type === "basic" || type.type === "fast"; // Wave 2: basic + fast
    if (wave === 3) return type.type === "basic" || type.type === "fast" || type.type === "tank"; // Wave 3: add tank
    if (wave === 4) return type.type === "basic" || type.type === "fast" || type.type === "tank" || type.type === "shooter"; // Wave 4: add shooter
    if (wave >= 5 && wave < 8) return type.type !== "sniper" && type.type !== "elite"; // Wave 5-7: all except sniper/elite
    if (wave >= 8 && wave < 10) return type.type !== "elite"; // Wave 8-9: add sniper
    return true; // Wave 10+: all types (except boss which is already filtered)
  });
  
  const totalWeight = availableTypes.reduce((sum, type) => sum + type.spawnWeight, 0);
  let random = Math.random() * totalWeight;
  
  for (const type of availableTypes) {
    random -= type.spawnWeight;
    if (random <= 0) {
      return type;
    }
  }
  
  return availableTypes[0] || ENEMY_TYPES[0]; // Fallback
};

export const getBossEnemyType = (): EnemyType => {
  return ENEMY_TYPES.find(type => type.type === "boss") || ENEMY_TYPES[0];
};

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
  {
    id: "sawBlade",
    name: "Orbiting Saw Blade",
    description: "Add a spinning blade that orbits you",
    icon: "🌀",
    apply: (player) => ({ ...player, sawBlades: player.sawBlades + 1 }),
  },
  {
    id: "pet",
    name: "Combat Drone",
    description: "Summon a drone that attacks enemies",
    icon: "🤖",
    apply: (player) => ({ 
      ...player, 
      pets: [...player.pets, {
        id: `pet-${Date.now()}-${Math.random()}`,
        x: player.x,
        y: player.y,
        radius: 8,
        damage: player.damage * 0.5,
        attackSpeed: 0.5,
        lastAttack: 0,
      }]
    }),
  },
  {
    id: "slowField",
    name: "Slow Field",
    description: "Create/expand a field that slows enemies by 70%",
    icon: "❄️",
    apply: (player) => ({ ...player, slowFieldRadius: player.slowFieldRadius + 80 }),
  },
  {
    id: "piercing",
    name: "Piercing Shots",
    description: "Your attacks pierce through +1 enemy",
    icon: "🎪",
    apply: (player) => ({ ...player, piercing: player.piercing + 1 }),
  },
  {
    id: "multishot",
    name: "Multishot",
    description: "Fire 2 additional projectiles in a spread",
    icon: "💫",
    apply: (player) => ({ 
      ...player, 
      multishot: player.multishot + 2
    }),
  },
  {
    id: "projectileSize",
    name: "Larger Projectiles",
    description: "+40% projectile size",
    icon: "⭕",
    apply: (player) => ({ ...player, projectileSize: player.projectileSize * 1.4 }),
  },
  {
    id: "xpGain",
    name: "XP Boost",
    description: "+30% XP from all sources",
    icon: "✨",
    apply: (player) => ({ ...player, xpMultiplier: player.xpMultiplier * 1.3 }),
  },
  {
    id: "healthRegen",
    name: "Regeneration",
    description: "+2 health per second",
    icon: "💚",
    apply: (player) => ({ ...player, healthRegen: player.healthRegen + 2 }),
  },
  {
    id: "critChance",
    name: "Critical Strike",
    description: "+15% crit chance (2x damage)",
    icon: "💥",
    apply: (player) => ({ ...player, critChance: player.critChance + 0.15 }),
  },
  {
    id: "critDamage",
    name: "Deadly Precision",
    description: "+50% critical damage",
    icon: "🎇",
    apply: (player) => ({ ...player, critDamage: player.critDamage + 0.5 }),
  },
  {
    id: "megaDamage",
    name: "Power Surge",
    description: "+50% damage",
    icon: "⚡",
    apply: (player) => ({ ...player, damage: player.damage * 1.5 }),
  },
  {
    id: "swiftness",
    name: "Swift Movement",
    description: "+40% movement speed",
    icon: "💨",
    apply: (player) => ({ ...player, speed: player.speed * 1.4 }),
  },
  {
    id: "rapidFire",
    name: "Rapid Fire",
    description: "+50% attack speed",
    icon: "🌟",
    apply: (player) => ({ ...player, attackSpeed: player.attackSpeed * 1.5 }),
  },
  {
    id: "massiveHealth",
    name: "Fortitude",
    description: "+100 max health and heal to full",
    icon: "🛡️",
    apply: (player) => ({ 
      ...player, 
      maxHealth: player.maxHealth + 100,
      health: player.maxHealth + 100
    }),
  },
  {
    id: "sniperRange",
    name: "Sniper Scope",
    description: "+80% attack range",
    icon: "🔭",
    apply: (player) => ({ ...player, attackRange: player.attackRange * 1.8 }),
  },
];

export const getRandomUpgrades = (count: number = 3): Upgrade[] => {
  const allUpgrades = createUpgrades();
  const shuffled = [...allUpgrades].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, allUpgrades.length));
};
