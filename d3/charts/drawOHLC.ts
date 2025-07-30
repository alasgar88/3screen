import type { ChartParams, CandleData } from '../types';

export function drawOHLC(data: CandleData[], { chartArea, x, y }: ChartParams) {
  const bars = chartArea.selectAll('.ohlc-bar').data(data, (d: any) => d.date);

  const barsEnter = bars.enter().append('g').attr('class', 'ohlc-bar');

  // High-low line
  barsEnter
    .append('line')
    .attr('x1', (d) => x(d.date.toISOString())! + x.bandwidth() / 2)
    .attr('x2', (d) => x(d.date.toISOString())! + x.bandwidth() / 2)
    .attr('y1', (d) => y(d.high))
    .attr('y2', (d) => y(d.low))
    .attr('stroke', 'black');

  // Open tick (left)
  barsEnter
    .append('line')
    .attr('x1', (d) => x(d.date.toISOString())! + x.bandwidth() / 2 - 5)
    .attr('x2', (d) => x(d.date.toISOString())! + x.bandwidth() / 2)
    .attr('y1', (d) => y(d.open))
    .attr('y2', (d) => y(d.open))
    .attr('stroke', 'black');

  // Close tick (right)
  barsEnter
    .append('line')
    .attr('x1', (d) => x(d.date.toISOString())! + x.bandwidth() / 2)
    .attr('x2', (d) => x(d.date.toISOString())! + x.bandwidth() / 2 + 5)
    .attr('y1', (d) => y(d.close))
    .attr('y2', (d) => y(d.close))
    .attr('stroke', 'black');

  bars.exit().remove();
}
