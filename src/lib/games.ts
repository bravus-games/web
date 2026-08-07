import gamesData from "@/data/games.json";
import roadmapData from "@/data/roadmap.json";
import type { Game, GameCategory, ProcessStep, RoadmapItem } from "@/lib/types";

export const categories = gamesData.categories as GameCategory[];
export const games = gamesData.games as Game[];
export const processSteps = roadmapData.process as ProcessStep[];
export const roadmapItems = roadmapData.roadmap as RoadmapItem[];

export function getGamesByCategory(categoryId: string): Game[] {
  return games.filter((game) => game.category === categoryId);
}

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export function groupRoadmapByYear(items: RoadmapItem[] = roadmapItems) {
  const years = [...new Set(items.map((item) => item.year))].sort();
  return years.map((year) => ({
    year,
    items: items.filter((item) => item.year === year),
  }));
}
