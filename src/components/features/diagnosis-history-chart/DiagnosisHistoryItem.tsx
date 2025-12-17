import { Box, Typography, useTheme } from '@mui/material';
import { ArrowDropUp, ArrowDropDown } from '@mui/icons-material';

interface DiagnosisHistoryItemProps {
  type: 'systolic' | 'diastolic';
  value: number;
  level: string;
}

const DiagnosisHistoryItem: React.FC<DiagnosisHistoryItemProps> = ({ type, value, level }) => {
  const theme = useTheme();

  const isHigher = level.toLowerCase().includes('higher');
  const isLower = level.toLowerCase().includes('lower');

  const color = type === 'systolic' ? theme.palette.chart.systolic : theme.palette.chart.diastolic;
  const label = type.charAt(0).toUpperCase() + type.slice(1);

  return (
    <Box sx={{ minWidth: 180 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Box
          sx={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            bgcolor: color,
          }}
        />
        <Typography fontSize={14} fontWeight={700}>
          {label}
        </Typography>
      </Box>
      <Typography fontSize={22} fontWeight={700}>
        {value}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, minHeight: 24 }}>
        {isHigher && <ArrowDropUp sx={{ fontSize: 20 }} />}
        {isLower && <ArrowDropDown sx={{ fontSize: 20 }} />}
        <Typography fontSize={12} whiteSpace='nowrap'>
          {level}
        </Typography>
      </Box>
    </Box>
  );
};

export default DiagnosisHistoryItem;
