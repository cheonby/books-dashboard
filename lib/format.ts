export function formatPrice(value: number | null): string {
  if (value === null) return "–";
  // 34.775 같은 값이 부동소수점 오차로 내림되지 않도록 먼저 정리한다.
  const pence = Math.round(Number((value * 100).toFixed(4)));
  return `£${(pence / 100).toFixed(2)}`;
}

export function formatRating(value: number | null): string {
  return value === null ? "–" : value.toFixed(2);
}
