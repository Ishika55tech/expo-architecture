import { en } from "@/localization/resources/en";
import { hi } from "@/localization/resources/hi";

export const translations = {
  en,
  hi
} as const;

export const defaultLocale = "en" as const;

export type TranslationSchema = typeof en;
export type SupportedLocale = keyof typeof translations;
