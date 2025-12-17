import { Box, Typography } from '@mui/material';

interface PatientInfoItemProps {
  iconName: string;
  label: string;
  value: string;
}

const PatientDetailItem: React.FC<PatientInfoItemProps> = ({ iconName, label, value }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <img src={`/images/${iconName}`} alt={label} style={{ width: 42, height: 42 }} />
      <Box>
        <Typography fontSize={14} fontWeight={500} color='text.primary'>
          {label}
        </Typography>
        <Typography fontSize={14} fontWeight={700} color='text.primary'>
          {value}
        </Typography>
      </Box>
    </Box>
  );
};

export default PatientDetailItem;
