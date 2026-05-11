export function formatQty(qty: string | number | undefined, scale: number): string {
  if (qty === undefined || qty === null || qty === "") return "";
  const n = parseFloat(String(qty).replace(",", "."));
  if (Number.isNaN(n)) return String(qty);
  const v = n * scale;
  if (Math.abs(v - Math.round(v)) < 0.05) return String(Math.round(v));
  if (v < 1) return v.toFixed(2).replace(/\.?0+$/, "").replace(".", ",");
  return v.toFixed(1).replace(/\.0$/, "").replace(".", ",");
}

export function formatScale(scale: number): string {
  if (scale % 1 === 0) return String(scale);
  return scale.toFixed(2).replace(/0+$/, "").replace(/\.$/, "").replace(".", ",");
}
