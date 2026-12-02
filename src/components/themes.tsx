import type { ThemeKey } from "../data/types";

/**
 * Challenge card themes. Keep the keys for CSV/import compatibility and customize labels,
 * colours, and descriptions here when reskinning for a new event.
 */
export const THEME_INFO: Record<ThemeKey, { label: string; tint: string; ink: string; fact: string }> = {
  plastics: { label: "Track 1", tint: "#E3F2F1", ink: "#1E6F73", fact: "Investigation and open-source analysis." },
  energy: { label: "Track 2", tint: "#FBF0D2", ink: "#9A7317", fact: "Systems, logs, and runtime puzzles." },
  water: { label: "Track 3", tint: "#DFF0FA", ink: "#1E5B7A", fact: "Data querying and anomaly hunting." },
  ewaste: { label: "Track 4", tint: "#ECE8F5", ink: "#5B4B8A", fact: "Forensics, files, and metadata." },
  food: { label: "Track 5", tint: "#EAF4DD", ink: "#4D7A1F", fact: "Automation, scripting, and parsing." },
  climate: { label: "Track 6", tint: "#F8E6DE", ink: "#A14B2F", fact: "Cryptography, encodings, and logic." },
};

export function ThemeArt({ theme, size = 64 }: { theme: ThemeKey; size?: number }) {
  const c = THEME_INFO[theme].ink;
  const common = { width: size, height: size, viewBox: "0 0 64 64", fill: "none", stroke: c, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  return (
    <svg {...common}>
      <rect x="12" y="12" width="40" height="40" rx="10" />
      <path d="M24 26l6 6-6 6M34 38h8" />
    </svg>
  );
}
