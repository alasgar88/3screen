import type { CandleData } from '../types';

export type MACDPoint = {
  date: Date;
  macd: number;
  signal: number;
  histogram: number;
};

export type MACDOptions = {
  shortPeriod?: number; // default: 12
  longPeriod?: number; // default: 26
  signalPeriod?: number; // default: 9
};

/**
 * Calculates MACD indicator from closing prices with customizable periods.
 */
export function calculateMACD(
  data: CandleData[],
  options: MACDOptions = {}
): MACDPoint[] {
  const { shortPeriod = 12, longPeriod = 26, signalPeriod = 9 } = options;

  const closingPrices = data.map((d) => d.close);
  const dates = data.map((d) => d.date);

  const ema = (period: number, prices: number[]): number[] => {
    const k = 2 / (period + 1);
    const result: number[] = [];

    let emaPrev = prices.slice(0, period).reduce((a, b) => a + b, 0) / period;
    result[period - 1] = emaPrev;

    for (let i = period; i < prices.length; i++) {
      const emaValue = prices[i] * k + emaPrev * (1 - k);
      result[i] = emaValue;
      emaPrev = emaValue;
    }

    return result;
  };

  const emaShort = ema(shortPeriod, closingPrices);
  const emaLong = ema(longPeriod, closingPrices);

  const macdLine: number[] = closingPrices.map((_, i) => {
    if (i < longPeriod) return NaN;
    return emaShort[i] - emaLong[i];
  });

  const signalLine = ema(
    signalPeriod,
    macdLine.map((v) => (isNaN(v) ? 0 : v))
  );

  const result: MACDPoint[] = [];

  for (let i = 0; i < closingPrices.length; i++) {
    if (i < longPeriod + signalPeriod - 1) continue;

    const macd = macdLine[i];
    const signal = signalLine[i];
    const histogram = macd - signal;

    result.push({
      date: new Date(dates[i]),
      macd,
      signal,
      histogram,
    });
  }

  return result;
}
