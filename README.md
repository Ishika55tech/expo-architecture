# Expo Architecture Starter

Reusable Expo + TypeScript + Expo Router base project for quickly starting production-ready apps.

## What this starter includes

- Expo SDK setup with Expo Router and typed routes.
- Clean, scalable folder architecture by responsibility.
- Environment variable bootstrap with runtime validation.
- API client layer (`axios`) to centralize network calls.
- Localization foundation with typed translation keys and runtime language switching.
- Strict TypeScript + Expo ESLint setup.
- EAS build profiles for development, preview, and production.

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

3. Start the app:

   ```bash
   npm run start
   ```

## Scripts

- `npm run start` - start Expo dev server
- `npm run android` - run Android build
- `npm run ios` - run iOS build
- `npm run web` - run web build
- `npm run lint` - run Expo lint
- `npm run typecheck` - run TypeScript checks

## Suggested architecture

```text
expo-architecture/
  app/                     # expo-router entry points and route files
  src/
    components/
      ui/                  # design-system level shared UI
    config/                # app configuration and env parsing
    constants/             # static constants and themes
    localization/          # i18n provider and translation resources
    features/              # feature-first modules
      home/
        screens/
        services/
        hooks/
        types/
    lib/                   # framework/library wrappers
      api/
    utils/                 # pure utility helpers
  app.json                 # Expo app config
  eas.json                 # EAS build profiles
  tsconfig.json
  eslint.config.js
```

## How to reuse for a new app

1. Copy this folder and rename it to your new project name.
2. Update `package.json` name and `app.json` fields (`name`, `slug`, bundle IDs).
3. Fill `.env` values for your environments.
4. Start building features inside `src/features`.

## Notes

- Keep secrets out of source control. Use `EXPO_PUBLIC_` variables for client-safe values only.
- For app secrets, use EAS secrets or your backend.

## Localization

- Translation resources live in `src/localization/resources`.
- `LocalizationProvider` is wired in `app/_layout.tsx`.
- Access translations from any component with `useLocalization()`:

  ```tsx
  const { t, locale, setLocale } = useLocalization();

  return <Text>{t("home.title")}</Text>;
  ```

- Add new keys in `src/localization/resources/en.ts`, then mirror them in other locale files (`hi.ts`, etc.).
- `TranslationKey` types are inferred from `en.ts`, so invalid keys are caught at compile time.
