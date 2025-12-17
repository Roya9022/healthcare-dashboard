import { Box } from '@mui/material';
import { useTheme } from '@mui/material';
import VitalCardItem from './VitalCardItem';
import text from '../../../constants/text.json';

interface VitalsCardsProps {
  latest: any;
}

const VitalsCards: React.FC<VitalsCardsProps> = ({ latest }) => {
  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', gap: '20px', justifyContent: 'flex-start' }}>
      <VitalCardItem
        title={text.vitalsCards.respiratoryRate}
        value={latest.respiratory_rate.value}
        unit=' bpm'
        level={latest.respiratory_rate.levels}
        iconName='respiratory_rate.svg'
        backgroundColor={theme.palette.vitals.respiratory}
      />
      <VitalCardItem
        title={text.vitalsCards.temperature}
        value={latest.temperature.value}
        unit='°F'
        level={latest.temperature.levels}
        iconName='temperature.svg'
        backgroundColor={theme.palette.vitals.temperature}
      />
      <VitalCardItem
        title={text.vitalsCards.heartRate}
        value={latest.heart_rate.value}
        unit=' bpm'
        level={latest.heart_rate.levels}
        iconName='heart_bpm.svg'
        backgroundColor={theme.palette.vitals.heartRate}
      />
    </Box>
  );
};

export default VitalsCards;
