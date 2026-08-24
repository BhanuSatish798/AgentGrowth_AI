/**
 * Transforms price history records into normalized SVG polyline coordinates.
 *
 * @param priceHistory Array of { date: string; price: number }
 * @param width ViewBox width (default: 100)
 * @param height ViewBox height (default: 30)
 * @param padding Vertical buffer padding in pixels (default: 4)
 * @returns Normalized SVG coordinate points string (e.g., "0.0,24.0 16.7,21.2 ... 100.0,6.0")
 */
export function generatePriceSparklinePoints(
  priceHistory: { date: string; price: number }[] | undefined,
  width = 100,
  height = 30,
  padding = 4
): string {
  if (!priceHistory || priceHistory.length === 0) {
    return `0.0,${(height / 2).toFixed(1)} ${width.toFixed(1)},${(height / 2).toFixed(1)}`;
  }

  if (priceHistory.length === 1) {
    return `0.0,${(height / 2).toFixed(1)} ${width.toFixed(1)},${(height / 2).toFixed(1)}`;
  }

  const prices = priceHistory.map((p) => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;

  // If flat line (zero variance)
  if (priceRange === 0) {
    return `0.0,${(height / 2).toFixed(1)} ${width.toFixed(1)},${(height / 2).toFixed(1)}`;
  }

  const usableHeight = height - padding * 2;

  return priceHistory
    .map((point, index) => {
      const x = ((index / (priceHistory.length - 1)) * width).toFixed(1);
      // Higher price appears near the top (lower Y), lower price near bottom (higher Y)
      const normalized = (point.price - minPrice) / priceRange;
      const y = (height - padding - normalized * usableHeight).toFixed(1);
      return `${x},${y}`;
    })
    .join(' ');
}
