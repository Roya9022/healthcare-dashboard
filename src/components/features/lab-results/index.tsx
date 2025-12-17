import { Card, List, ListItem, ListItemText, Typography, Box, IconButton, useTheme } from '@mui/material';
import { Download } from '@mui/icons-material';
import text from '../../../constants/text.json';

interface LabResultsProps {
  labs: string[];
}

const LabResults: React.FC<LabResultsProps> = ({ labs }) => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        p: 3,
        bgcolor: 'background.paper',
        borderRadius: '16px',
        maxHeight: '296px',
        display: 'flex',
        flexDirection: 'column',
      }}>
      <Typography className='section-title' sx={{ mb: 2 }}>
        {text.labResults.title}
      </Typography>
      <Box
        sx={{
          overflowY: 'auto',
          overflowX: 'hidden',
          flex: 1,
          '&::-webkit-scrollbar': { width: '6px' },
          '&::-webkit-scrollbar-thumb': { backgroundColor: theme.palette.primary.main, borderRadius: '3px' },
          '&::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
        }}>
        <List disablePadding>
          {labs.map((lab, index) => (
            <ListItem
              key={index}
              divider={index !== labs.length - 1}
              sx={{
                px: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor: theme.palette.chart.divider,
              }}>
              <ListItemText primary={lab} />
              <IconButton size='small' edge='end'>
                <Download fontSize='small' />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Card>
  );
};

export default LabResults;
