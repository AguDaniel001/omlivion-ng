"use client";

import { whatsappUrl } from "@/lib/content";
import { useThemeDetection } from "@/hooks/use-theme-detection";
import { WhatsApp } from "./icons";

export default function WhatsAppFab() {
  const isLight = useThemeDetection();

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-fab ${isLight ? "wa-fab--on-light" : "wa-fab--on-dark"}`}
      style={{ color: isLight ? "var(--paper)" : "var(--ink)" }}
      aria-label="Chat with Omlivion on WhatsApp"
      title="Chat with Omlivion on WhatsApp"
    >
      <WhatsApp aria-hidden="true" />
    </a>
  );
}
