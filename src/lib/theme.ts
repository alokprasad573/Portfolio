export const DOOM_COLORS = {
  void: "#080B09",
  black: "#101612",
  forest: "#14251B",
  panel: "#1C2921",
  deepGreen: "#163D29",
  emerald: "#28613C",
  moss: "#657A42",
  glow: "#91A85C",
  gold: "#B49359",
  bronze: "#755B37",
  steel: "#777D78",
  silver: "#BFC4BC",
  white: "#E8E9E1",
  muted: "#929A90",
  marvelRed: "#C9272C",
} as const;

export type DoomColorToken = keyof typeof DOOM_COLORS;
