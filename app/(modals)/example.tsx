import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";
import { useLocalization } from "@/localization/localization-provider";

export default function ExampleModalScreen() {
  const { t } = useLocalization();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("modal.example.title")}</Text>
      <Text style={styles.subtitle}>{t("modal.example.subtitle")}</Text>
      <Link href="/" style={styles.link}>
        {t("common.close")}
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginBottom: 20,
    textAlign: "center"
  },
  link: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.primary
  }
});
