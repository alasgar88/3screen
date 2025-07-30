// Chart dimensions
export const CHART_MARGIN = { top: 20, right: 60, bottom: 100, left: 0 }; // Extra bottom margin for date labels
export const CHART_WIDTH = 960 - CHART_MARGIN.left - CHART_MARGIN.right;
export const CHART_HEIGHT = 600 - CHART_MARGIN.top - CHART_MARGIN.bottom;
export const INDICATORS_HEIGHT = 150;
export const TRADING_DAYS_PER_MONTH = 21; // Approximate trading days per month
export const VISIBLE_BARS = 8 * TRADING_DAYS_PER_MONTH; // 8 months visible initially
