import { Pressable, StyleSheet, Text, View } from "react-native";

import { Screen } from "@/components/ui/screen";
import { theme } from "@/constants/theme";
import { useHomeMessage } from "@/features/home/hooks/use-home-message";
import { useLocalization } from "@/localization/localization-provider";

export function HomeScreen() {
  const message = useHomeMessage();
  const { locale, setLocale, t, availableLocales } = useLocalization();

  return (
    <Screen>
      <View style={styles.wrapper}>
        <View style={styles.localeRow}>
          <Text style={styles.localeLabel}>{t("common.language")}</Text>
          {availableLocales.map((item) => {
            const isActive = item === locale;
            const label = item === "en" ? t("common.english") : t("common.hindi");

            return (
              <Pressable
                key={item}
                onPress={() => setLocale(item)}
                style={[styles.localeButton, isActive && styles.localeButtonActive]}
              >
                <Text
                  style={[
                    styles.localeButtonText,
                    isActive && styles.localeButtonTextActive
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.title}>{message.title}</Text>
        <Text style={styles.subtitle}>{message.subtitle}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: theme.spacing.sm
  },
  localeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md
  },
  localeLabel: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: "600"
  },
  localeButton: {
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: 999,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs
  },
  localeButtonActive: {
    backgroundColor: theme.colors.primary
  },
  localeButtonText: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "600"
  },
  localeButtonTextActive: {
    color: theme.colors.background
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 24,
    fontWeight: "700"
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 16,
    lineHeight: 24
  }
});
