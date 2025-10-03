'use client';

import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useLocale } from 'next-intl';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface LocationChartProps {
  data: { city?: string; area?: string; count: number; percentage: number }[];
  title: string;
  type: 'city' | 'area';
}

export default function LocationChart({ data, title, type }: LocationChartProps) {
  const locale = useLocale();
  const isRtl = locale === 'he';

  const chartData = {
    labels: data.map(d => type === 'city' ? d.city : d.area),
    datasets: [
      {
        label: title,
        data: data.map(d => d.count),
        backgroundColor: type === 'city' ? 'rgba(59, 130, 246, 0.6)' : 'rgba(16, 185, 129, 0.6)',
        borderColor: type === 'city' ? 'rgba(59, 130, 246, 1)' : 'rgba(16, 185, 129, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y' as const,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 16,
        },
        color: '#1e3a8a',
      },
    },
    scales: {
      x: {
        ticks: {
          font: {
            family: isRtl ? 'Heebo, sans-serif' : 'Inter, sans-serif',
          },
        },
        title: {
          display: true,
          text: isRtl ? 'מספר חברים' : 'Number of Members',
          font: {
            size: 14,
          },
          color: '#4b5563',
        },
        beginAtZero: true,
      },
      y: {
        ticks: {
          font: {
            family: isRtl ? 'Heebo, sans-serif' : 'Inter, sans-serif',
          },
        },
        title: {
          display: true,
          text: isRtl ? (type === 'city' ? 'עיר' : 'אזור') : (type === 'city' ? 'City' : 'Area'),
          font: {
            size: 14,
          },
          color: '#4b5563',
        },
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
      <Bar data={chartData} options={options} />
    </div>
  );
}