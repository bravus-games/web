import type { Dictionary } from "@/i18n/dictionaries/types";

type PathValue = string;

/**
 * Resolve a dotted path against the dictionary tree.
 * Example: t(dict, "games.items.elImpostor")
 */
export function t(dictionary: Dictionary, path: string): PathValue {
  const parts = path.split(".");
  let current: unknown = dictionary;

  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }

  return typeof current === "string" ? current : path;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
