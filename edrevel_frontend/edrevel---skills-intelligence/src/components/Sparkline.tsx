// 


import { useEffect, useRef } from "react";

declare const Chart: any;

export default function Sparkline({ values }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !values?.length) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: values.map((_, i) => i + 1),
        datasets: [
          {
            data: values,
            borderColor: "#0e7ba0",
            pointRadius: 0,
            borderWidth: 2,
            tension: 0.0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        scales: {
          x: { display: false },
          y: { display: false },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, [values]);

  return (
    <div style={{ width: 120, height: 35 }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}