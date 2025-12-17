import { useEffect, useState } from 'react';
import { Box, Card, Typography } from '@mui/material';
import { fetchPatients } from './api/fetchPatients';
import NavigationMenu from './components/features/navigation-menu';
import PatientsList from './components/features/patients-list';
import PatientDetails from './components/features/patient-details';
import DiagnosisHistoryChart from './components/features/diagnosis-history-chart';
import VitalsCards from './components/features/vitals-cards';
import DiagnosticList from './components/features/diagnostic-list';
import LabResults from './components/features/lab-results';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';

export default function App() {
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatientName, setSelectedPatientName] = useState<string>('Jessica Taylor');

  useEffect(() => {
    fetchPatients().then(setPatients);
  }, []);

  if (patients.length === 0) return <div>Loading...</div>;

  const patient = patients.find((p) => p.name === selectedPatientName);

  if (!patient) return <div>Patient not found</div>;

  const latest = patient.diagnosis_history[0];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: '18px' }}>
        <NavigationMenu />
        <Box sx={{ display: 'flex', gap: '32px', mt: '32px' }}>
          <Box sx={{ flexShrink: 0 }}>
            <PatientsList
              patients={patients}
              selectedPatient={selectedPatientName}
              onSelectPatient={setSelectedPatientName}
            />
          </Box>
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <Card
              elevation={0}
              sx={{
                bgcolor: 'background.paper',
                borderRadius: '16px',
                p: '20px',
              }}>
              <Typography className='section-title' sx={{ mb: '40px' }}>
                Diagnosis History
              </Typography>
              <DiagnosisHistoryChart history={patient.diagnosis_history} />
              <Box sx={{ mt: '20px' }}>
                <VitalsCards latest={latest} />
              </Box>
            </Card>
            <DiagnosticList list={patient.diagnostic_list} />
          </Box>
          <Box sx={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <PatientDetails data={patient} />
            <LabResults labs={patient.lab_results} />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
