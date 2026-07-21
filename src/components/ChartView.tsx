import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Translation } from '../i18n';

// 注册 Chart.js 组件
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartDataLabels
);

interface ChartViewProps {
  labels: string[];
  values: number[];
  year?: string;
  showDataLabels?: boolean; // 是否显示数据标签
  t: Translation; // 新增翻译参数
}

const ChartView: React.FC<ChartViewProps> = ({ labels, values, year, showDataLabels = false, t }) => {
  const chartRef = React.useRef<any>(null);

  // 格式化图表标签（只显示月/日 时:分，支持 YYYY/MM/DD 和 YYYY-MM-DD 两种格式）
  const formatLabel = (dateTimeStr: string) => {
    // 匹配 YYYY-MM-DD HH:mm 或 YYYY/MM/DD HH:mm
    const match = dateTimeStr.match(/\d{4}[\/-](\d{2})[\/-](\d{2})\s+(\d{2}:\d{2})/);
    return match ? `${match[1]}/${match[2]} ${match[3]}` : dateTimeStr;
  };

  const chartLabels = labels.map(formatLabel);

  const data = {
    labels: chartLabels,
    datasets: [
      {
        label: `${t.chart.glucoseValue} (mmol/L)`,
        data: values,
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.05)',
        borderWidth: 2,
        tension: 0.2,
        pointRadius: 3,
        fill: true,
        datalabels: {
          display: showDataLabels, // 根据 prop 控制显示/隐藏
          align: 'top' as const,
          anchor: 'end' as const,
          offset: 4,
          font: {
            size: 8,
            weight: 'bold' as const,
          },
          color: '#667eea',
          formatter: (value: number) => value.toFixed(1),
        },
      },
      {
        label: `${t.chart.highLine} (10.0)`,
        data: Array(values.length).fill(10),
        borderColor: '#e53e3e',
        borderDash: [6, 6],
        borderWidth: 1.5,
        pointRadius: 0,
        fill: false,
        datalabels: {
          display: false, // 阈值线不显示标签
        },
      },
      {
        label: `${t.chart.lowLine} (3.9)`,
        data: Array(values.length).fill(3.9),
        borderColor: '#ecc94b',
        borderDash: [6, 6],
        borderWidth: 1.5,
        pointRadius: 0,
        fill: false,
        datalabels: {
          display: false, // 阈值线不显示标签
        },
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // 允许图表自由调整宽高比
    plugins: {
          tooltip: {
        callbacks: {
          label: (context: any) => `${context.dataset.label}: ${context.raw} mmol/L`,
          title: (tooltipItems: any) => {
            const idx = tooltipItems[0].dataIndex;
            return labels[idx] || '';
          },
        },
      },
      legend: {
        position: 'top' as const,
      },
      datalabels: {
        display: false, // 默认不显示（屏幕模式）
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: t.chart.yAxis,
          font: { size: 12 },
        },
        min: 3,
        max: 16,
        ticks: {
          stepSize: 1,
        },
      },
      x: {
        title: {
          display: false,
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45,
          autoSkip: true,
          maxTicksLimit: 18,
        },
      },
    },
  };

  return (
    <div className="chart-container chart-with-datalabels">
      <Line 
        ref={chartRef}
        data={data} 
        options={options} 
        plugins={[ChartDataLabels]}
      />
      {year && (
        <div className="chart-year-label">📅 {t.chart.dataYear}：{year}</div>
      )}
    </div>
  );
};

export default ChartView;
