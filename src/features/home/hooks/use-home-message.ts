import { useMemo } from "react";

import type { HomeMessage } from "@/features/home/types";
import { useLocalization } from "@/localization/localization-provider";

export function useHomeMessage(): HomeMessage {
  const { t } = useLocalization();

  return useMemo(
    () => ({
      title: t("home.title"),
      subtitle: t("home.subtitle")
    }),
    [t]
  );
}
