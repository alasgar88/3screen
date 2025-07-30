import type { ChartParams, CandleData } from '../types';
import * as d3 from 'd3';

export function drawArea(data: CandleData[], { chartArea, x, y }: ChartParams) {
  chartArea
    .append('path')
    .datum(data)
    .attr('class', 'area-chart')
    .attr('fill', 'rgba(30,144,255,0.3)')
    .attr('stroke', 'steelblue')
    .attr('stroke-width', 2)
    .attr(
      'd',
      d3
        .area<CandleData>()
        .x((d) => x(d.date.toISOString())! + x.bandwidth() / 2)
        .y0(y.range()[0])
        .y1((d) => y(d.close))
    );
}
