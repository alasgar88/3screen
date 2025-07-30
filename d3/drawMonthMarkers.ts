import * as d3 from 'd3';
import type { CandleData, MonthLabel } from './types';
import { CHART_MARGIN } from './constants';

/**
 * Draws monthly labels and vertical dashed grid lines under the chart.
 *
 * @param dateArea      <g> element for month labels (text)
 * @param gridGroup     <g> element for vertical dashed lines
 * @param x             ScaleBand used for x-axis (dates)
 * @param data          Visible candle data
 * @param currentOffsetY Vertical Y-offset to place labels and lines
 */
export const drawMonthMarkers = (
  dateArea: d3.Selection<SVGGElement, unknown, any, any>,
  gridGroup: d3.Selection<SVGGElement, unknown, any, any>,
  x: d3.ScaleBand<string>,
  data: CandleData[],
  currentOffsetY: number
): void => {
  const months: MonthLabel[] = [];

  data.forEach((d, i) => {
    const date = new Date(d.date);
    const month = date.toLocaleString('default', { month: 'short' });

    if (i === 0 || months[months.length - 1]?.month !== month) {
      months.push({
        month,
        position: x(d.date.toISOString())! + x.bandwidth() / 2,
      });
    }
  });

  dateArea.attr(
    'transform',
    `translate(${CHART_MARGIN.left},${currentOffsetY})`
  );

  const labels = dateArea
    .selectAll<SVGTextElement, MonthLabel>('.date-label')
    .data(months);

  labels
    .enter()
    .append('text')
    .attr('class', 'date-label')
    .merge(labels)
    .attr('x', (d) => d.position)
    .attr('y', 15)
    .attr('text-anchor', 'middle')
    .text((d) => d.month);
  labels.exit().remove();

  const verticalLines = gridGroup
    .selectAll<SVGLineElement, MonthLabel>('.month-grid-line')
    .data(months);

  verticalLines
    .enter()
    .append('line')
    .attr('class', 'month-grid-line')
    .merge(verticalLines)
    .attr('x1', (d) => d.position)
    .attr('x2', (d) => d.position)
    .attr('y1', 0)
    .attr('y2', currentOffsetY)
    .attr('stroke', '#e0e0e0')
    .attr('stroke-dasharray', '2,2');
  verticalLines.exit().remove();
};
