import type { ChartParams, CandleData } from '../types';
import * as d3 from 'd3';

export function drawLine(data: CandleData[], { chartArea, x, y }: ChartParams) {
  chartArea
    .append('path')
    .datum(data)
    .attr('class', 'line-chart')
    .attr('fill', 'none')
    .attr('stroke', 'steelblue')
    .attr('stroke-width', 2)
    .attr(
      'd',
      d3
        .line<CandleData>()
        .x((d) => x(d.date.toISOString())! + x.bandwidth() / 2)
        .y((d) => y(d.close))
    );
}
