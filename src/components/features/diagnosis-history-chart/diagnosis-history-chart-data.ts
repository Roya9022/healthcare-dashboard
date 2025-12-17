import { DiagnosisHistoryItemTypes } from './diagnosis-history-chart.types';

export const getFilteredHistory = (history: DiagnosisHistoryItemTypes[]) => {
  const reversedHistory = history ? [...history].reverse() : [];

  const filteredHistory = reversedHistory.filter((item) => {
    const isOct2023OrLater =
      (item.year === 2023 && ['October', 'November', 'December'].includes(item.month)) ||
      (item.year === 2024 && ['January', 'February', 'March'].includes(item.month));
    return isOct2023OrLater;
  });

  const march2024Index = filteredHistory.findIndex((item) => item.month === 'March' && item.year === 2024);
  const defaultIndex = march2024Index !== -1 ? march2024Index : filteredHistory.length - 1;

  return {
    filteredHistory,
    defaultIndex: defaultIndex >= 0 ? defaultIndex : 0,
  };
};

export const getChartData = (history: DiagnosisHistoryItemTypes[], theme: any) => {
  const labels = history.map((item) => `${item.month.substring(0, 3)}, ${item.year}`);
  const systolic = history.map((m) => m.blood_pressure.systolic.value);
  const diastolic = history.map((m) => m.blood_pressure.diastolic.value);

  return {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolic,
        borderColor: theme.palette.chart.systolic,
        backgroundColor: theme.palette.chart.systolic,
        tension: 0.4,
        pointRadius: 7,
        pointHoverRadius: 8,
        pointBackgroundColor: theme.palette.chart.systolic,
        pointBorderColor: theme.palette.chart.systolic,
        borderWidth: 2,
      },
      {
        label: 'Diastolic',
        data: diastolic,
        borderColor: theme.palette.chart.diastolic,
        backgroundColor: theme.palette.chart.diastolic,
        tension: 0.4,
        pointRadius: 7,
        pointHoverRadius: 8,
        pointBackgroundColor: theme.palette.chart.diastolic,
        pointBorderColor: theme.palette.chart.diastolic,
        borderWidth: 2,
      },
    ],
  };
};
