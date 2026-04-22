import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";

import {
  defaultLocale,
  translations,
  type SupportedLocale
} from "@/localization/resources";
import type { TranslationKey, TranslationParams } from "@/localization/types";

type LocalizationContextValue = {
  locale: SupportedLocale;
  availableLocales: SupportedLocale[];
  setLocale: (locale: SupportedLocale) => void;
  t: (key: TranslationKey, params?: TranslationParams) => string;
};

const LocalizationContext = createContext<LocalizationContextValue | undefined>(
  undefined
);

function getInitialLocale(): SupportedLocale {
  const runtimeLocale = Intl.DateTimeFormat().resolvedOptions().locale;
  const normalizedLocale = runtimeLocale.toLowerCase().split("-")[0];

  if (normalizedLocale in translations) {
    return normalizedLocale as SupportedLocale;
  }

  return defaultLocale;
}

function getValueByPath(source: object, path: string): string | undefined {
  const keys = path.split(".");
  let currentValue: unknown = source;

  for (const key of keys) {
    if (
      typeof currentValue !== "object" ||
      currentValue === null ||
      !(key in currentValue)
    ) {
      return undefined;
    }

    currentValue = (currentValue as Record<string, unknown>)[key];
  }

  return typeof currentValue === "string" ? currentValue : undefined;
}

function interpolate(
  template: string,
  params: TranslationParams | undefined
): string {
  if (!params) {
    return template;
  }

  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const value = params[key];
    return value === undefined ? "" : String(value);
  });
}

export function LocalizationProvider({ children }: PropsWithChildren) {
  const [locale, setLocale] = useState<SupportedLocale>(getInitialLocale);

  const translate = useCallback(
    (key: TranslationKey, params?: TranslationParams): string => {
      const localeValue = getValueByPath(translations[locale], key);
      const fallbackValue = getValueByPath(translations[defaultLocale], key);
      const resolvedValue = localeValue ?? fallbackValue ?? key;

      return interpolate(resolvedValue, params);
    },
    [locale]
  );

  const value = useMemo<LocalizationContextValue>(
    () => ({
      locale,
      availableLocales: Object.keys(translations) as SupportedLocale[],
      setLocale,
      t: translate
    }),
    [locale, translate]
  );

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalization(): LocalizationContextValue {
  const context = useContext(LocalizationContext);

  if (!context) {
    throw new Error("useLocalization must be used within LocalizationProvider.");
  }

  return context;
}
