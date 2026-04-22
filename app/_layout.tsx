import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { LocalizationProvider } from "@/localization/localization-provider";

export default function RootLayout() {
  return (
    <LocalizationProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen
          name="(modals)"
          options={{
            presentation: "modal"
          }}
        />
      </Stack>
    </LocalizationProvider>
  );
}
