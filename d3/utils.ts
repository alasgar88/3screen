import * as d3 from 'd3';
import type { CandleData } from './types';

// Throttle utility function (based on requestAnimationFrame for better responsiveness)
export function throttle(callback: (...args: any[]) => void, delay: number) {
  let lastCall = 0;
  return function (...args: any[]) {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      callback(...args);
    }
  };
}

export function calculateVisibleRange(dataLength: number, barsPerMonth = 21) {
  const visibleBars = 8 * barsPerMonth;
  const startIndex = Math.max(0, dataLength - visibleBars);
  const endIndex = dataLength;
  return { startIndex, endIndex };
}

/**
 * Sets the domain (input range) for the chart's x, y, and yVolume scales
 * based on the provided visible data slice.
 *
 * - x: Maps each date to a band position on the horizontal axis.
 * - y: Maps price values (low to high) to vertical positions.
 * - yVolume: Maps volume values to vertical positions below the price chart.
 *
 * Optionally, if `yAxisRight` is provided, redraws the Y-axis labels
 * to reflect the updated price scale.
 *
 * This function must be called before rendering any chart elements
 * (candles, lines, volume bars, etc.) to ensure correct positioning.
 *
 * @param data        Visible candle data (typically sliced)
 * @param x           D3 scaleBand for the X-axis (date)
 * @param y           D3 scaleLinear for the Y-axis (price)
 * @param yVolume     D3 scaleLinear for the volume chart area
 * @param yAxisRight  (Optional) D3 selection for the Y-axis group (right side)
 */
export function setDomains(
  data: CandleData[],
  x: d3.ScaleBand<string>,
  y: d3.ScaleLinear<number, number>,
  yVolume: d3.ScaleLinear<number, number>,
  yAxisRight?: d3.Selection<SVGGElement, unknown, null, undefined>
): void {
  x.domain(data.map((d) => d.date.toISOString()));

  // ✅ Add padding to price domain
  const minLow = d3.min(data, (d) => d.low) ?? 0;
  const maxHigh = d3.max(data, (d) => d.high) ?? 0;
  const padding = (maxHigh - minLow) * 0.05;

  y.domain([minLow - padding, maxHigh + padding]);
  yVolume.domain([0, d3.max(data, (d) => d.volume) ?? 0]);

  // ✅ Redraw Y-axis if provided
  if (yAxisRight) {
    yAxisRight.call(
      d3.axisRight(y).tickFormat((d) => `$${(d as number).toFixed(2)}`)
    );
    yAxisRight.selectAll('.domain').remove();
  }
}
