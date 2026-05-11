export type CardHeight = "tall" | "med" | "short";

const RATIOS: Record<CardHeight, number> = {
  tall: 3 / 4.4,
  med: 3 / 3.6,
  short: 3 / 2.8,
};

export function pickHeight(id: number): CardHeight {
  const m = ((id % 3) + 3) % 3;
  if (m === 0) return "tall";
  if (m === 1) return "med";
  return "short";
}

export function aspectFor(h: CardHeight): number {
  return RATIOS[h];
}

export function greeting(date: Date = new Date()): string {
  const h = date.getHours();
  if (h < 5) return "Bonne nuit";
  if (h < 12) return "Bonjour";
  if (h < 18) return "Bon après-midi";
  return "Bonsoir";
}
