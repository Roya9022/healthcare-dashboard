import { Card, Typography } from '@mui/material';

interface VitalCardProps {
  title: string;
  value: number;
  unit: string;
  level: string;
  iconName: string;
  backgroundColor: string;
}

const VitalCardItem = ({ title, value, unit, level, iconName, backgroundColor }: VitalCardProps) => {
  return (
    <Card
      elevation={0}
      sx={{
        padding: '16px',
        bgcolor: backgroundColor,
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        minWidth: 228,
        height: 242,
        boxShadow: 'none',
        flex: '1 1 228px',
      }}>
      <img src={`/images/${iconName}`} alt={title} style={{ width: 96, height: 96, marginBottom: 16 }} />
      <Typography fontSize={16} fontWeight={400} color='text.primary' sx={{ mb: '2px' }}>
        {title}
      </Typography>
      <Typography fontSize={30} fontWeight={800} color='text.primary' sx={{ mb: '16px' }}>
        {value}
        {unit}
      </Typography>
      <Typography fontSize={14} fontWeight={400} color='text.primary'>
        {level}
      </Typography>
    </Card>
  );
};

export default VitalCardItem;
