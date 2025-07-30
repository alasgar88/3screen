import * as d3 from 'd3';
import type { ChartParams, CandleData } from '../types';

interface VolumeParams extends ChartParams {
  offsetY: number;
}

export function drawVolume({
  data,
  chartArea,
  x,
  yVolume,
  offsetY,
  startIndex,
  endIndex,
}: VolumeParams): number {
  const indicatorHeight = 100; // Height for the volume chart

  // Adjust the yVolume scale to account for the offsetY
  yVolume.range([offsetY + indicatorHeight, offsetY]);

  // Bind data to .volume rects and use modern .join() API
  chartArea
    .selectAll<SVGRectElement, CandleData>('.volume')
    .data(data)
    .join('rect')
    .attr('class', 'volume')
    .attr('x', (d) => x(d.date.toISOString())!)
    .attr('y', (d) => yVolume(d.volume))
    .attr('width', x.bandwidth())
    .attr('height', (d) => Math.abs(yVolume(0) - yVolume(d.volume)))
    .attr('fill', (d) => (d.close > d.open ? 'green' : 'red'));

  return indicatorHeight + 20;
}
