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
  type: "basic" | "fast" | "tank" | "elite";
  color: string;
}

export interface Projectile extends Position {
  radius: number;
  damage: number;
  speed: number;
  angle: number;
  targetId?: string;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  icon: string;
  apply: (player: Player) => Player;
}
