import type { Locale } from "@/lib/i18n";
import en from "./en";
import fr from "./fr";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
