import * as d3 from 'd3';
import type { CandleData, ChartType, ChartParams } from './types';

import {
  drawCandlestick,
  drawLine,
  drawArea,
  drawHeikinAshi,
  drawRenko,
  drawOHLC,
} from './charts';

export const chartDrawers = {
  candlestick: drawCandlestick,
  line: drawLine,
  area: drawArea,
  heikinAshi: drawHeikinAshi,
  renko: drawRenko,
  ohlc: drawOHLC,
} as const;

export function drawChart(
  data: CandleData[],
  chartType: ChartType,
  chartParams: ChartParams
): void {
  // ✅ Clear previous chart elements
  chartParams.chartArea
    .selectAll(
      '.candlestick, .line-chart, .area-chart, .heikin-ashi, .renko, .ohlc-bar'
    )
    .remove();

  // ✅ Redraw horizontal grid lines (left axis without text)
  const yGrid = d3
    .axisLeft(chartParams.y)
    .tickSize(-chartParams.CHART_WIDTH)
    .tickFormat(() => '');

  chartParams.gridGroup.call(yGrid);
  chartParams.gridGroup
    .selectAll('.tick line')
    .attr('stroke', '#e0e0e0')
    .attr('stroke-dasharray', '2,2');
  chartParams.gridGroup.selectAll('.domain').remove();

  // ✅ Draw the selected chart type
  const drawer = chartDrawers[chartType];
  if (drawer) drawer(data, chartParams);
  else console.warn(`Unsupported chart type: ${chartType}`);
}
