'use client';

import { useEffect, useRef, useState } from 'react';

export default function ChartPage() {
    const chartRef = useRef<HTMLDivElement>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        let chartMounted = true;
        async function fetchData() {
            setLoading(true);
            const res = await fetch('/api/stock-data?symbol=AAPL');
            const rawData = await res.json();

            const data = rawData.map((d: any) => ({
                ...d,
                date: new Date(d.date),
            }));

            if (!chartMounted) return;

            const { initializeChart } = await import('@/d3/');
            initializeChart(data);

            setLoading(false);
        }

        fetchData();

        return () => {
            chartMounted = false;

            // ✅ Clean up existing chart
            const svg = document.querySelector('#candlestick-chart svg');
            if (svg) {
                svg.remove();
            }
        };
    }, []);

    return (
        <div>
            <h1>Stock Chart (AAPL)</h1>
            {loading && <p>Loading chart...</p>}
            <div id="candlestick-chart" ref={chartRef}></div>
        </div>
    );
}
