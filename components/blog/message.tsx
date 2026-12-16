"use client";

import { useApp } from "@/components/app-context";
import type { Key } from "@/lib/i18n";

// Keep the story and its metadata server-rendered. Only interface labels change.
export function Message({ id }: { id: Key }) {
  const { t } = useApp();
  return <>{t(id)}</>;
}
