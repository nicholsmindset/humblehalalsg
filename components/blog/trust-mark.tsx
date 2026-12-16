"use client";

import { useApp } from "../app-context";

// Only used by the local specimen sheet. These are editorial indicators,
// not replicas of a certifier's mark or assertions about any business.
export const markLabels = {
  muis: ["MUIS certified", "Diperakui MUIS"],
  "muslim-owned": ["Muslim-owned", "Milik Muslim"],
  "admin-verified": ["Verified by Humble Halal", "Disahkan Humble Halal"],
  "self-declared": ["Self-declared, check with the outlet", "Diisytihar sendiri, semak dengan kedai"],
} as const;
export type MarkStatus = keyof typeof markLabels;
export function TrustMark({
  status,
  compact,
  checked,
}: {
  status?: MarkStatus | null;
  compact?: boolean;
  checked?: string;
}) {
  const { lang } = useApp();
  if (!status || !Object.hasOwn(markLabels, status)) return null;
  const ms = lang === "ms";
  const label = markLabels[status][ms ? 1 : 0];
  const date =
    checked &&
    new Intl.DateTimeFormat(ms ? "ms-MY" : "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Singapore",
    }).format(new Date(checked));
  const caption = date ? label + (ms ? ". Disemak " : ". Checked ") + date : label;
  const square = status === "admin-verified";
  const dashed = status === "self-declared";
  return (
    <span
      data-mark={status}
      role={compact ? "img" : undefined}
      aria-label={compact ? caption : undefined}
      title={compact ? caption : undefined}
      style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, color: "var(--ink)" }}
    >
      <svg
        aria-hidden="true"
        width={compact ? 20 : 26}
        height={compact ? 20 : 26}
        viewBox="0 0 24 24"
        style={{ flexShrink: 0 }}
      >
        {square ? (
          <rect x="2" y="2" width="20" height="20" rx="1" fill="#89590d" />
        ) : (
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke={dashed ? "var(--steel)" : "var(--teal)"}
            strokeWidth="2"
            strokeDasharray={dashed ? "3 2" : undefined}
            fill={status === "muis" ? "var(--teal)" : "none"}
          />
        )}
        {(status === "muis" || square) && (
          <path d="m6.5 12 3.5 3.5 7.5-7.5" stroke="white" strokeWidth="2.4" fill="none" />
        )}
      </svg>
      {!compact && caption}
    </span>
  );
}
