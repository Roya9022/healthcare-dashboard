import {
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Box,
  Typography,
  useTheme,
} from '@mui/material';
import { SearchOutlined, MoreHorizOutlined } from '@mui/icons-material';
import text from '../../../constants/text.json';

interface Patient {
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
}

interface PatientsListProps {
  patients: Patient[];
  selectedPatient: string;
  onSelectPatient: (name: string) => void;
}

const PatientsList: React.FC<PatientsListProps> = ({ patients, selectedPatient, onSelectPatient }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        borderRadius: '16px',
      }}>
      <Box sx={{ p: 2, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography className='section-title' sx={{ fontSize: 24 }}>
          {text.patientsList.title}
        </Typography>
        <SearchOutlined />
      </Box>

      <List
        sx={{
          flexGrow: 1,
          overflow: 'auto',
          px: 2,
          '&::-webkit-scrollbar': { width: '6px' },
          '&::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
          '&::-webkit-scrollbar-thumb': { backgroundColor: theme.palette.primary.main, borderRadius: '3px' },
        }}>
        {patients.map((patient) => (
          <ListItem key={patient.name} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              selected={selectedPatient === patient.name}
              onClick={() => onSelectPatient(patient.name)}
              sx={{
                padding: '16px',
                height: '80px',
                '&.Mui-selected': {
                  bgcolor: theme.palette.chart.background,
                  '&:hover': { bgcolor: theme.palette.chart.background },
                },
              }}>
              <ListItemAvatar>
                <Avatar src={patient.profile_picture} />
              </ListItemAvatar>
              <ListItemText
                primary={patient.name}
                secondary={`${patient.gender}, ${patient.age}`}
                slotProps={{
                  primary: {
                    sx: { fontWeight: 700, fontSize: 14, color: theme.palette.text.primary },
                  },
                  secondary: {
                    sx: { fontWeight: 400, fontSize: 14, color: theme.palette.text.secondary },
                  },
                }}
              />
              <MoreHorizOutlined />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default PatientsList;
