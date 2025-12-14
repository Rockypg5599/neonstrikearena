export type PlayerShape = "circle" | "square" | "triangle" | "hexagon" | "star" | "diamond" | "pentagon" | "octagon" | "cross" | "crescent" | "gear" | "heart" | "skull" | "infinity" | "phoenix" | "crown";

export type AuraType = "none" | "blue" | "purple" | "fire" | "ice" | "lightning" | "rainbow" | "god" | "hardcore" | "shadow" | "cosmic" | "toxic" | "holy" | "blood" | "storm" | "void" | "celestial" | "cursed" | "glitch" | "eternal" | "phoenix" | "necro";

export interface StatBuff {
  speed?: number;
  damage?: number;
  health?: number;
  attackSpeed?: number;
  xpMultiplier?: number;
}

export interface Skin {
  id: string;
  name: string;
  shape: PlayerShape;
  price: number;
  color: string;
  buff: StatBuff;
}

export interface Aura {
  id: string;
  name: string;
  type: AuraType;
  price: number;
  description: string;
  buff: StatBuff;
}

export interface ShopState {
  coins: number;
  purchasedSkins: string[];
  purchasedAuras: string[];
  equippedSkin: PlayerShape;
  equippedAura: AuraType;
}
