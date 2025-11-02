export type PlayerShape = "circle" | "square" | "triangle" | "hexagon" | "star" | "diamond";

export type AuraType = "none" | "blue" | "purple" | "fire" | "ice" | "lightning" | "rainbow" | "god" | "hardcore";

export interface Skin {
  id: string;
  name: string;
  shape: PlayerShape;
  price: number;
  color: string;
}

export interface Aura {
  id: string;
  name: string;
  type: AuraType;
  price: number;
  description: string;
}

export interface ShopState {
  coins: number;
  purchasedSkins: string[];
  purchasedAuras: string[];
  equippedSkin: PlayerShape;
  equippedAura: AuraType;
}
