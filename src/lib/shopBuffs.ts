import { PlayerShape, AuraType, StatBuff } from "@/types/shop";

const SKIN_BUFFS: Record<PlayerShape, StatBuff> = {
  circle: { speed: 1 },
  square: { health: 1.15 },
  triangle: { damage: 1.2 },
  hexagon: { health: 1.25 },
  star: { xpMultiplier: 1.3 },
  diamond: { attackSpeed: 1.25 },
};

const AURA_BUFFS: Record<AuraType, StatBuff> = {
  none: {},
  blue: { speed: 1.1 },
  purple: { damage: 1.15 },
  fire: { damage: 1.2, attackSpeed: 1.1 },
  ice: { health: 1.2 },
  lightning: { attackSpeed: 1.3 },
  rainbow: { xpMultiplier: 1.5 },
  god: { speed: 1.5, damage: 1.5, health: 1.5 },
  hardcore: { damage: 1.3, xpMultiplier: 1.25 },
};

export const getSkinBuff = (shape: PlayerShape): StatBuff => {
  return SKIN_BUFFS[shape] || {};
};

export const getAuraBuff = (type: AuraType): StatBuff => {
  return AURA_BUFFS[type] || {};
};

export const applyBuffs = (baseStats: { speed: number; damage: number; health: number; attackSpeed: number; xpMultiplier: number }, skinBuff: StatBuff, auraBuff: StatBuff) => {
  return {
    speed: baseStats.speed * (skinBuff.speed || 1) * (auraBuff.speed || 1),
    damage: baseStats.damage * (skinBuff.damage || 1) * (auraBuff.damage || 1),
    health: baseStats.health * (skinBuff.health || 1) * (auraBuff.health || 1),
    attackSpeed: baseStats.attackSpeed * (skinBuff.attackSpeed || 1) * (auraBuff.attackSpeed || 1),
    xpMultiplier: baseStats.xpMultiplier * (skinBuff.xpMultiplier || 1) * (auraBuff.xpMultiplier || 1),
  };
};
