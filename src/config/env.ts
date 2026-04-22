const requiredPublicVars = ["EXPO_PUBLIC_API_URL", "EXPO_PUBLIC_APP_ENV"] as const;

type RequiredPublicVar = (typeof requiredPublicVars)[number];

function getEnvValue(key: RequiredPublicVar): string {
  const value = process.env[key];

  if (!value || value.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

export const env = {
  apiUrl: getEnvValue("EXPO_PUBLIC_API_URL"),
  appEnv: getEnvValue("EXPO_PUBLIC_APP_ENV")
} as const;
