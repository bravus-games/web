export type Locale = "es" | "en";

export type GameStatus = "available" | "coming-soon";

export type GameCategoryId = "party" | "daily" | "sports";

export interface StoreLinks {
  googlePlay: string | null;
  appStore: string | null;
}

export interface Game {
  id: string;
  slug: string;
  nameKey: string;
  category: GameCategoryId;
  status: GameStatus;
  image: string;
  accent: string;
  stores: StoreLinks;
}

export interface GameCategory {
  id: GameCategoryId;
  nameKey: string;
  descriptionKey: string;
}

export interface RoadmapItem {
  id: string;
  year: number;
  labelKey: string;
  status: "planned" | "coming-soon";
}

export interface ProcessStep {
  id: string;
  titleKey: string;
  descriptionKey: string;
}
