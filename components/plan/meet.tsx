"use client";

import { useRef, useState } from "react";
import { useApp } from "@/components/app-context";
import type { Place } from "@/lib/plan";
import { meetingMessage } from "@/lib/branch-links";

export function Meet({ place, choices }: { place: Place; choices: Place[] }) {
  const { lang, t } = useApp();
  const ms = lang === "ms";
  const [open, setOpen] = useState(false);
  const [arrival, setArrival] = useState("");
  const [fallback, setFallback] = useState("");
  const [copied, copy] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const alternatives = open
    ? choices.filter((p) => p.id !== place.id && p.ref && p.checked)
    : [];
  const message = meetingMessage(
    place,
    ms,
    alternatives.find((p) => p.id === fallback),
    arrival,
  );
  return (
    <details
      className="meet-here"
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary>{ms ? "Jumpa di sini" : "Meet me here"}</summary>
      {open && (
        <div>
          {place.slug === "bedok-mall-halal-food" && (
            <label>
              {ms ? "Cara tiba" : "Arriving by"}
              <select
                value={arrival}
                onChange={(e) => {
                  setArrival(e.target.value);
                  copy("");
                }}
              >
                <option value="">{ms ? "Pilih jika perlu" : "Optional"}</option>
                <option
                  value={
                    ms
                      ? "Dari MRT, masuk melalui B2."
                      : "The MRT link enters Bedok Mall on B2."
                  }
                >
                  MRT
                </option>
                <option
                  value={
                    ms
                      ? "Pusat tukaran bas di Aras 2."
                      : "The bus interchange is on Level 2."
                  }
                >
                  {ms ? "Bas" : "Bus"}
                </option>
                <option
                  value={
                    ms
                      ? "Tempat turun di Aras 1 berhampiran #01-45/46."
                      : "Use the Level 1 drop-off near #01-45/46."
                  }
                >
                  {ms ? "Kereta · Aras 1" : "Car · Level 1"}
                </option>
                <option
                  value={
                    ms
                      ? "Tempat turun di pintu masuk tempat letak kereta B2 berhampiran #B2-48."
                      : "Use the B2 car park drop-off near #B2-48."
                  }
                >
                  {ms ? "Kereta · B2" : "Car · B2"}
                </option>
              </select>
            </label>
          )}
          {!!alternatives.length && (
            <label>
              {ms ? "Pilihan kedua" : "Backup meeting point"}
              <select
                value={fallback}
                onChange={(e) => {
                  setFallback(e.target.value);
                  copy("");
                }}
              >
                <option value="">{ms ? "Tiada" : "None"}</option>
                {alternatives.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.location}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            {ms ? "Mesej untuk dikongsi" : "Message preview"}
            <textarea readOnly ref={field} value={message} rows={6} />
          </label>
          <div className="branch-actions">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  copy(t("plan.copied"));
                } catch {
                  field.current?.select();
                  copy(t("plan.manual"));
                }
              }}
            >
              {ms ? "Salin mesej" : "Copy message"}
            </button>
            <a
              href={"https://wa.me/?text=" + encodeURIComponent(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("plan.shareVia")}
            </a>
          </div>
          <small role="status">{copied}</small>
        </div>
      )}
    </details>
  );
}
