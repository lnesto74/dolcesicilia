export function formatMoney(value: number, decimals = 2): string {
  return `S$${value.toLocaleString("en-SG", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function formatMoneyAuto(value: number): string {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return formatMoney(value, hasCents ? 2 : 0);
}

export function formatTemp(value: number): string {
  return `${value.toFixed(1)}°C`;
}
