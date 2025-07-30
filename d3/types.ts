import * as d3 from 'd3';

export type ChartType =
  | 'candlestick'
  | 'line'
  | 'area'
  | 'heikinAshi'
  | 'renko'
  | 'ohlc';

export type CandleData = {
  date: Date; // The time of the candle
  open: number; // Opening price
  high: number; // Highest price during the candle
  low: number; // Lowest price during the candle
  close: number; // Closing price
  volume: number; // Volume traded during this candle
};

export type ChartParams = {
  data: CandleData[]; // Raw or sliced candle data
  startIndex: number; // Starting index of visible data
  endIndex: number; // Ending index of visible data
  chartArea: d3.Selection<SVGGElement, unknown, any, any>; // Main <g> where chart is drawn
  svg: d3.Selection<SVGSVGElement, unknown, any, any>; // Full <svg> element
  x: d3.ScaleBand<string>; // X-axis scale (dates → bands)
  y: d3.ScaleLinear<number, number>; // Y-axis scale (price)
  yVolume: d3.ScaleLinear<number, number>; // Y scale for volume bars
  CHART_WIDTH: number;
  CHART_HEIGHT: number;
  CHART_MARGIN: { top: number; right: number; bottom: number; left: number };
  xAxisGroup: d3.Selection<SVGGElement, unknown, any, any>; // X-axis <g>
  yAxisGroupRight: d3.Selection<SVGGElement, unknown, any, any>; // Y-axis <g>
  gridGroup: d3.Selection<SVGGElement, unknown, any, any>; // Horizontal gridlines
  dateArea: d3.Selection<SVGGElement, unknown, any, any>; // Date label layer
};

export type MonthLabel = { month: string; position: number };
