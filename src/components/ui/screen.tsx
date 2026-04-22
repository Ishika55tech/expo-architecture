import type { PropsWithChildren } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";

type ScreenProps = PropsWithChildren;

export function Screen({ children }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff"
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 20
  }
});
