import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler } from 'chart.js';
import { Typography, Box, useTheme } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import BloodPressureItem from './DiagnosisHistoryItem';
import { DiagnosisHistoryItemTypes } from './diagnosis-history-chart.types';
import { getFilteredHistory, getChartData } from './diagnosis-history-chart-data';
import text from '../../../constants/text.json';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

interface DiagnosisHistoryChartProps {
  history: DiagnosisHistoryItemTypes[];
}

const DiagnosisHistoryChart: React.FC<DiagnosisHistoryChartProps> = ({ history }) => {
  const theme = useTheme();
  const { filteredHistory, defaultIndex } = getFilteredHistory(history);
  const [selectedMonth, setSelectedMonth] = useState(defaultIndex);

  if (!filteredHistory.length) return null;

  const data = getChartData(filteredHistory, theme);

  const currentMonthData = filteredHistory[selectedMonth];
  const currentSystolic = currentMonthData?.blood_pressure.systolic.value || 160;
  const currentSystolicLevel =
    currentMonthData?.blood_pressure.systolic.levels || text.diagnosisHistoryChart.systolicLevelDefault;
  const currentDiastolic = currentMonthData?.blood_pressure.diastolic.value || 78;
  const currentDiastolicLevel =
    currentMonthData?.blood_pressure.diastolic.levels || text.diagnosisHistoryChart.diastolicLevelDefault;

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        callbacks: {
          label: (context: any) => `${context.dataset.label}: ${context.parsed.y}`,
        },
      },
    },
    scales: { y: { beginAtZero: false, grid: { display: true } }, x: { grid: { display: false } } },
    onClick: (_: any, elements: any) => elements.length && setSelectedMonth(elements[0].index),
    onHover: (_: any, elements: any) => elements.length && setSelectedMonth(elements[0].index),
  };

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        backgroundColor: theme.palette.chart.background,
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        maxHeight: '300px',
        gap: '36px',
      }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <Typography fontWeight='bold' fontSize={18}>
            {text.diagnosisHistoryChart.title}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1 }}>
            <Typography fontSize='14px' fontWeight={400}>
              {text.diagnosisHistoryChart.lastMonths}
            </Typography>
            <KeyboardArrowDown sx={{ fontSize: 18 }} />
          </Box>
        </div>
        <Box sx={{ height: 187, minWidth: '550px', width: '100%' }}>
          <Line data={data} options={options} />
        </Box>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <BloodPressureItem type='systolic' value={currentSystolic} level={currentSystolicLevel} />
        <Box sx={{ height: '1px', bgcolor: theme.palette.chart.divider, my: '16px' }} />
        <BloodPressureItem type='diastolic' value={currentDiastolic} level={currentDiastolicLevel} />
      </div>
    </Box>
  );
};

export default DiagnosisHistoryChart;
