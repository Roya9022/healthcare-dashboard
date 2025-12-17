import { Box, Button, Typography, Divider, useTheme } from '@mui/material';
import {
  Payment,
  ChatBubbleOutline,
  CalendarToday,
  PeopleAltOutlined,
  HomeOutlined,
  MoreVert,
  SettingsOutlined,
} from '@mui/icons-material';
import text from '../../../constants/text.json';

const NavigationMenu: React.FC = () => {
  const theme = useTheme();

  const menuItems = [
    { label: text.navigationMenu.menuItems.overview, icon: HomeOutlined },
    { label: text.navigationMenu.menuItems.patients, icon: PeopleAltOutlined },
    { label: text.navigationMenu.menuItems.schedule, icon: CalendarToday },
    { label: text.navigationMenu.menuItems.message, icon: ChatBubbleOutline },
    { label: text.navigationMenu.menuItems.transactions, icon: Payment },
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        bgcolor: 'background.paper',
        padding: '11px',
        borderRadius: '70px',
        height: '72px',
      }}>
      <Box>
        <img src='/images/logo.svg' alt={text.navigationMenu.logoAlt} style={{ height: 40 }} />
      </Box>

      <Box sx={{ display: 'flex', gap: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.label === text.navigationMenu.menuItems.patients;

          return (
            <Button
              key={item.label}
              startIcon={<Icon />}
              sx={{
                height: '41px',
                textTransform: 'none',
                bgcolor: isActive ? theme.palette.button.primary : 'transparent',
                borderRadius: '41px',
                px: 2,
                fontWeight: 'bold',
                fontSize: 14,
                color: isActive ? theme.palette.text.primary : theme.palette.text.secondary,
                '&:hover': {
                  bgcolor: isActive ? theme.palette.button.primary : theme.palette.action.hover,
                },
              }}>
              {item.label}
            </Button>
          );
        })}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <img src='/images/dr_simmons.png' alt='Doctor' style={{ width: 44, height: 44, borderRadius: '50%' }} />
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: 14, whiteSpace: 'nowrap' }}>
              {text.navigationMenu.doctorName}
            </Typography>
            <Typography sx={{ fontSize: 12, whiteSpace: 'nowrap' }}>
              {text.navigationMenu.doctorRole}
            </Typography>
          </Box>
        </Box>
        <Divider orientation='vertical' flexItem sx={{ mx: 1 }} />
        <SettingsOutlined sx={{ cursor: 'pointer', fontSize: 20 }} />
        <MoreVert sx={{ cursor: 'pointer', fontSize: 20 }} />
      </Box>
    </Box>
  );
};

export default NavigationMenu;
