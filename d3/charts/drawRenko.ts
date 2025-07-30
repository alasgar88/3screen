import type { ChartParams, CandleData } from '../types';

export function drawRenko(
  data: CandleData[],
  { chartArea, x, y }: ChartParams
) {
  // Simplified Renko (fixed brick size)
  const brickSize = 2; // You can base this on ATR
  const bricks: CandleData[] = [];

  let prevClose = data[0].close;
  for (const d of data) {
    const diff = d.close - prevClose;
    const count = Math.floor(Math.abs(diff) / brickSize);
    const direction = diff > 0 ? 1 : -1;

    for (let i = 1; i <= count; i++) {
      const close = prevClose + i * brickSize * direction;
      const open = close - brickSize * direction;
      bricks.push({
        ...d,
        open,
        close,
        high: Math.max(open, close),
        low: Math.min(open, close),
      });
    }
    if (count > 0) prevClose = bricks[bricks.length - 1].close;
  }

  chartArea
    .selectAll('.renko')
    .data(bricks)
    .enter()
    .append('rect')
    .attr('class', 'renko')
    .attr('x', (d) => x(d.date.toISOString())!)
    .attr('y', (d) => y(Math.max(d.open, d.close)))
    .attr('width', x.bandwidth())
    .attr('height', (d) => Math.abs(y(d.open) - y(d.close)))
    .attr('fill', (d) => (d.close > d.open ? 'green' : 'red'));
}
