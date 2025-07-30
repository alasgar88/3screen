import type { ChartParams, CandleData } from '../types';

export function drawCandlestick(
  data: CandleData[],
  { chartArea, x, y }: ChartParams
) {
  const bars = chartArea
    .selectAll('.candlestick')
    .data(data, (d: any) => d.date);

  const barsEnter = bars.enter().append('g').attr('class', 'candlestick');

  barsEnter
    .append('line')
    .merge(bars.select('line'))
    .attr('x1', (d) => x(d.date.toISOString())! + x.bandwidth() / 2)
    .attr('x2', (d) => x(d.date.toISOString())! + x.bandwidth() / 2)
    .attr('y1', (d) => y(d.high))
    .attr('y2', (d) => y(d.low))
    .attr('stroke', 'black');

  barsEnter
    .append('rect')
    .merge(bars.select('rect'))
    .attr('x', (d) => x(d.date.toISOString())!)
    .attr('y', (d) => y(Math.max(d.open, d.close)))
    .attr('width', x.bandwidth())
    .attr('height', (d) => Math.abs(y(d.open) - y(d.close)))
    .attr('fill', (d) => (d.close > d.open ? 'green' : 'red'));

  bars.exit().remove();
}
