export interface Position {
  x: number;
  y: number;
}

export interface Entity extends Position {
  radius: number;
  health: number;
  maxHealth: number;
}

export interface Player extends Entity {
  speed: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  damage: number;
  attackSpeed: number;
  attackRange: number;
  sawBlades: number;
  pets: Pet[];
  slowFieldRadius: number;
  piercing: number;
  multishot: number;
  projectileSize: number;
  xpMultiplier: number;
  healthRegen: number;
  critChance: number;
  critDamage: number;
  godMode: boolean;
  shield?: number;
  damageBoost?: number;
  magnetRadius?: number;
}

export interface Pet extends Position {
  id: string;
  radius: number;
  damage: number;
  attackSpeed: number;
  lastAttack: number;
}

export interface Enemy extends Entity {
  speed: number;
  damage: number;
  xpValue: number;
  type: "basic" | "fast" | "tank" | "elite" | "shooter" | "sniper" | "boss";
  color: string;
  isShooter?: boolean;
  shootRange?: number;
  shootSpeed?: number;
  shootCooldown?: number;
  lastShot?: number;
  isBoss?: boolean;
}

export interface Projectile extends Position {
  radius: number;
  damage: number;
  speed: number;
  angle: number;
  targetId?: string;
  isEnemyProjectile?: boolean;
}

export interface PowerUp extends Position {
  id: string;
  type: "health" | "shield" | "damage" | "magnet" | "bomb";
  radius: number;
  duration?: number;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  icon: string;
  apply: (player: Player) => Player;
}
