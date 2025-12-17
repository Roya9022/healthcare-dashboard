import { Card, Stack, Button, Typography, useTheme } from '@mui/material';
import PatientDetailItem from './PatientDetailItem';
import text from '../../../constants/text.json';

interface PatientDetailsProps {
  data: any;
}

const PatientDetails: React.FC<PatientDetailsProps> = ({ data }) => {
  const theme = useTheme();

  if (!data) return null;

  return (
    <Card elevation={0} sx={{ p: 3, bgcolor: 'background.paper', borderRadius: '16px' }}>
      <Stack alignItems='center' spacing={3}>
        <img
          src={data.profile_picture}
          alt={data.name}
          style={{ width: 200, height: 200, borderRadius: '50%', objectFit: 'cover' }}
        />
        <Typography className='section-title' textAlign='center'>
          {data.name}
        </Typography>
        <Stack spacing={3} width='100%' sx={{ mt: 3, pb: 5 }}>
          <PatientDetailItem
            iconName='birth_icon.svg'
            label={text.patientDetails.dateOfBirth}
            value={data.date_of_birth}
          />
          <PatientDetailItem iconName='female_icon.svg' label={text.patientDetails.gender} value={data.gender} />{' '}
          <PatientDetailItem
            iconName='phone_icon.svg'
            label={text.patientDetails.contactInfo}
            value={data.phone_number}
          />
          <PatientDetailItem
            iconName='phone_icon.svg'
            label={text.patientDetails.emergencyContacts}
            value={data.emergency_contact}
          />{' '}
          <PatientDetailItem
            iconName='insurance_icon.svg'
            label={text.patientDetails.insuranceProvider}
            value={data.insurance_type}
          />
        </Stack>
        <Button
          sx={{
            bgcolor: theme.palette.button.primary,
            width: 220,
            height: 41,
            borderRadius: '41px',
            textTransform: 'none',
            fontSize: 14,
            fontWeight: 700,
            '&:hover': {
              bgcolor: theme.palette.button.primary,
              opacity: 0.9,
            },
          }}>
          {text.patientDetails.showAllInfo}
        </Button>
      </Stack>
    </Card>
  );
};

export default PatientDetails;
