import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Mock data for leak alert trends (daily count)
const leakData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
    {
      label: "Leak Detections",
      data: [2, 5, 3, 7, 4, 6, 2],
      borderColor: "#FF6B6B",
      backgroundColor: "rgba(255,107,107,0.2)",
      tension: 0.4,
      fill: true,
      pointBackgroundColor: "#FF6B6B",
      pointBorderColor: "#fff",
      pointRadius: 5,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: true,
      position: "top" as const,
      labels: { color: "#FF6B6B" },
    },
    title: {
      display: false,
    },
    tooltip: {
      enabled: true,
      backgroundColor: "#F8F9FA",
      titleColor: "#0077B6",
      bodyColor: "#0077B6",
      borderColor: "#00B4D8",
      borderWidth: 1.5,
      borderRadius: 10,
      titleFont: { weight: "bold" as const, size: 14 },
      bodyFont: { weight: "bold" as const, size: 13 },
      padding: 12,
      displayColors: false,
      callbacks: {
        label: function (context: any) {
          return `Leak Detections: ${context.parsed.y}`;
        },
      },
    },
  },
  scales: {
    x: {
      ticks: { color: "#495057" },
      grid: { color: "#e0e0e0" },
    },
    y: {
      beginAtZero: true,
      ticks: { color: "#495057" },
      grid: { color: "#e0e0e0" },
    },
  },
};

export default function LeakAlertTrends() {
  return (
    <div className="bg-white/80 dark:bg-[#212529]/80 rounded-2xl shadow-md p-6 h-full flex flex-col">
      <div className="text-base font-extrabold text-[#0077B6] dark:text-[#CAF0F8] mb-4">
        Leak Alert Trends
      </div>
      <Line data={leakData} options={options} height={220} />
    </div>
  );
}
