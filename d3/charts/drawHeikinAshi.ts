import type { ChartParams, CandleData } from '../types';
import { drawCandlestick } from './drawCandleStick';

function toHeikinAshi(data: CandleData[]): CandleData[] {
  const result: CandleData[] = [];
  let prev = data[0];
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    const close = (d.open + d.high + d.low + d.close) / 4;
    const open = (prev.open + prev.close) / 2;
    const high = Math.max(d.high, open, close);
    const low = Math.min(d.low, open, close);
    result.push({ ...d, open, close, high, low });
    prev = { ...d, open, close, high, low };
  }
  return result;
}

export function drawHeikinAshi(data: CandleData[], chartParams: ChartParams) {
  const haData = toHeikinAshi(data);
  drawCandlestick(haData, chartParams);
}
