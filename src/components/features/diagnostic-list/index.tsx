import { Card, Typography, Box, Table, TableBody, TableCell, TableRow, useTheme } from '@mui/material';
import text from '../../../constants/text.json';

interface DiagnosticListProps {
  list: {
    name: string;
    description: string;
    status: string;
  }[];
}

const DiagnosticList: React.FC<DiagnosticListProps> = ({ list }) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        p: '20px',
        height: '385px',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: 'none',
        bgcolor: 'background.paper',
      }}>
      <Typography className='section-title' sx={{ mb: '32px' }}>
        {text.diagnosticList.title}
      </Typography>
      <Box
        sx={{
          background: theme.palette.background.default,
          borderRadius: '24px',
          px: 3,
          py: 2,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          fontWeight: 700,
          fontSize: '14px',
          mb: '40px',
        }}>
        <Box>{text.diagnosticList.columns.problem}</Box>
        <Box>{text.diagnosticList.columns.description}</Box>
        <Box>{text.diagnosticList.columns.status}</Box>
      </Box>
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          pr: 1,
          '&::-webkit-scrollbar': { width: '6px' },
          '&::-webkit-scrollbar-thumb': {
            background: theme.palette.primary.main,
            borderRadius: '10px',
          },
          '&::-webkit-scrollbar-track': { background: 'transparent' },
        }}>
        <Table sx={{ borderCollapse: 'separate' }}>
          <TableBody>
            {list.map((row, i) => {
              const hasDivider = i !== list.length - 1;
              const dividerStyle = {
                borderBottom: hasDivider ? `1px solid ${theme.palette.divider}` : 'none',
              };

              return (
                <TableRow key={i} sx={{ height: '40px' }}>
                  <TableCell
                    sx={{
                      ...dividerStyle,
                      borderTop: 'none',
                      color: theme.palette.text.primary,
                      py: 1.5,
                    }}>
                    {row.name}
                  </TableCell>
                  <TableCell
                    sx={{
                      ...dividerStyle,
                      borderTop: 'none',
                      color: theme.palette.text.primary,
                      py: 1.5,
                    }}>
                    {row.description}
                  </TableCell>
                  <TableCell
                    sx={{
                      ...dividerStyle,
                      borderTop: 'none',
                      textAlign: 'center',
                      color: theme.palette.text.primary,
                      py: 1.5,
                    }}>
                    <Typography textAlign='left' fontSize={14}>
                      {row.status}
                    </Typography>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Card>
  );
};

export default DiagnosticList;
