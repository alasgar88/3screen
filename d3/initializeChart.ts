import * as d3 from 'd3';
import { drawVolume } from './technical_indicators/drawVolume';
import type { CandleData, ChartParams, DrawIndicator } from './types';
import { throttle, setDomains, calculateVisibleRange } from './utils';
import { drawMonthMarkers } from './drawMonthMarkers';

import { drawChart } from './drawChart';

import {
  CHART_MARGIN,
  CHART_WIDTH,
  CHART_HEIGHT,
  INDICATORS_HEIGHT,
  VISIBLE_BARS,
} from '@/d3/constants';
import { log } from 'console';

export function initializeChart(
  data: CandleData[],
  ...drawIndicatorFunctions: DrawIndicator[]
): void {
  // visible chart range
  let { startIndex, endIndex } = calculateVisibleRange(data.length);

  // Define horizontal scale for dates (categorical axis)
  const x = d3.scaleBand<string>().range([0, CHART_WIDTH]).padding(0.3);

  // Define vertical scale for price values
  const y = d3.scaleLinear().range([CHART_HEIGHT, 0]);

  // Define vertical scale for volume bars, placed below the price chart
  const yVolume = d3
    .scaleLinear()
    .range([CHART_HEIGHT + INDICATORS_HEIGHT, CHART_HEIGHT]);

  // Create the main SVG container inside the element with id "candlestick-chart"
  const svg = d3
    .select('#candlestick-chart')
    .append('svg')
    .attr('width', CHART_WIDTH + CHART_MARGIN.left + CHART_MARGIN.right)
    .attr(
      'height',
      CHART_HEIGHT + INDICATORS_HEIGHT + CHART_MARGIN.top + CHART_MARGIN.bottom
    );

  // Create a group <g> for the main chart content, offset by margin
  const chartArea = svg
    .append('g')
    .attr('transform', `translate(${CHART_MARGIN.left},${CHART_MARGIN.top})`);

  // Create a group <g> below the chart for month labels (date indicators)
  const dateArea = svg
    .append('g')
    .attr('class', 'date-indicator')
    .attr(
      'transform',
      `translate(${CHART_MARGIN.left},${
        CHART_HEIGHT + INDICATORS_HEIGHT + CHART_MARGIN.top + 10
      })`
    );

  // Create a group <g> for the X-axis (bottom of the chart)
  const xAxisGroup = chartArea
    .append('g')
    .attr('transform', `translate(0,${CHART_HEIGHT + INDICATORS_HEIGHT})`);

  // Create a group <g> for the right Y-axis (price axis)
  const yAxisGroupRight = chartArea
    .append('g')
    .attr('transform', `translate(${CHART_WIDTH},0)`);

  // Create a group <g> for horizontal grid lines
  const gridGroup = chartArea.append('g').attr('class', 'grid');

  const sliced = data.slice(startIndex, endIndex);

  const chartParams: ChartParams = {
    data: sliced,
    startIndex,
    endIndex,
    chartArea,
    svg,
    x,
    y,
    yVolume,
    CHART_WIDTH,
    CHART_HEIGHT,
    CHART_MARGIN,
    xAxisGroup,
    yAxisGroupRight,
    gridGroup,
    dateArea,
  };

  setDomains(sliced, x, y, yVolume, chartParams.yAxisGroupRight);

  // Initial draw
  drawChart(sliced, 'candlestick', chartParams);

  let currentOffsetY = CHART_HEIGHT;

  // Draw base volume
  currentOffsetY += drawVolume({
    ...chartParams,
    data: sliced,
    offsetY: currentOffsetY,
  });

  // Draw all other indicators
  drawIndicatorFunctions.forEach((draw) => {
    const h = draw({ ...chartParams, offsetY: currentOffsetY });
    currentOffsetY += h;
  });

  svg.attr('height', currentOffsetY + CHART_MARGIN.bottom);

  drawMonthMarkers(dateArea, gridGroup, x, sliced, currentOffsetY);

  // Add zoom/pan behavior with throttling
  const zoom = d3
    .zoom<SVGSVGElement, unknown>()
    .scaleExtent([1, 1])
    .translateExtent([
      [-CHART_WIDTH, 0],
      [data.length * (CHART_WIDTH / VISIBLE_BARS), currentOffsetY],
    ])
    .on(
      'zoom',
      throttle((event) => {
        const transform = event.transform;
        const panOffset = Math.round(
          -transform.x / (CHART_WIDTH / VISIBLE_BARS)
        );
        const newStart = Math.max(
          0,
          Math.min(data.length - VISIBLE_BARS, startIndex + panOffset)
        );
        const newEnd = newStart + VISIBLE_BARS;

        if (newStart !== startIndex || newEnd !== endIndex) {
          startIndex = newStart;
          endIndex = newEnd;

          const sliced = data.slice(startIndex, endIndex);
          chartParams.data = sliced;
          chartParams.startIndex = startIndex;
          chartParams.endIndex = endIndex;

          svg.call(() => {
            zoom.transform(
              svg as d3.Selection<SVGSVGElement, unknown, HTMLElement, any>,
              d3.zoomIdentity.translate(0, 0)
            );
          });

          setDomains(sliced, x, y, yVolume, chartParams.yAxisGroupRight);

          drawChart(sliced, 'candlestick', chartParams);

          currentOffsetY = CHART_HEIGHT;
          currentOffsetY += drawVolume({
            ...chartParams,
            data: sliced,
            offsetY: currentOffsetY,
          });

          drawIndicatorFunctions.forEach((draw) => {
            const h = draw({ ...chartParams, offsetY: currentOffsetY });
            currentOffsetY += h;
          });

          drawMonthMarkers(dateArea, gridGroup, x, sliced, currentOffsetY);

          svg.attr('height', currentOffsetY + CHART_MARGIN.bottom);
        }
      }, 50)
    );

  svg.call(zoom);
}
