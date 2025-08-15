import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Chip
} from '@mui/material';
import {
  Dashboard,
  Help,
  Settings,
  Storage,
  People,
  CameraAlt
} from '@mui/icons-material';
import ConnectionStatus from './ConnectionStatus';

interface TopMenuBarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  onSettingsClick: () => void;
  isManager: boolean;
}

const TopMenuBar: React.FC<TopMenuBarProps> = ({ onNavigate, currentPage, onSettingsClick, isManager }) => {
  const [settingsAnchor, setSettingsAnchor] = useState<null | HTMLElement>(null);

  const handleSettingsClick = (event: React.MouseEvent<HTMLElement>) => {
    setSettingsAnchor(event.currentTarget);
  };

  const handleSettingsClose = () => {
    setSettingsAnchor(null);
  };

  const handleSettingsItemClick = (item: string) => {
    onNavigate(item);
    handleSettingsClose();
    onSettingsClick();
  };

  return (
    <AppBar position="static" elevation={0}>
      <Toolbar sx={{ minHeight: '70px' }}>
        {/* Company Branding */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 0, mr: 4 }}>
          <Avatar 
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main', 
              mr: 2,
              width: 48,
              height: 48,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <CameraAlt sx={{ fontSize: 28 }} />
          </Avatar>
          <Box>
            <Typography 
              variant="h5" 
              component="div" 
              sx={{ 
                fontWeight: 700, 
                color: 'white',
                lineHeight: 1.2
              }}
            >
              Akash Camera Production
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'rgba(255,255,255,0.8)',
                fontWeight: 500,
                letterSpacing: '0.5px'
              }}
            >
              Professional Hard Disk Management System
            </Typography>
          </Box>
        </Box>
        
        {/* Navigation Menu */}
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          <Button
            color="inherit"
            startIcon={<Dashboard />}
            onClick={() => onNavigate('dashboard')}
            sx={{
              backgroundColor: currentPage === 'dashboard' ? 'rgba(255,255,255,0.15)' : 'transparent',
              borderRadius: '8px',
              px: 3,
              py: 1.5,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
              }
            }}
          >
            Dashboard
          </Button>
          
          <Button
            color="inherit"
            startIcon={<Help />}
            onClick={() => onNavigate('how-it-works')}
            sx={{
              backgroundColor: currentPage === 'how-it-works' ? 'rgba(255,255,255,0.15)' : 'transparent',
              borderRadius: '8px',
              px: 3,
              py: 1.5,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
              }
            }}
          >
            How it Works
          </Button>
        </Box>

        {/* Right Side Elements */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Connection Status */}
          <ConnectionStatus />
          
          {/* Manager Badge */}
          {isManager && (
            <Chip
              label="Manager Mode"
              color="secondary"
              size="small"
              sx={{ 
                fontWeight: 600,
                backgroundColor: 'rgba(255,255,255,0.2)',
                color: 'white',
                '& .MuiChip-label': {
                  px: 2,
                }
              }}
            />
          )}

          {/* Settings Button - Only for Managers */}
          {isManager && (
            <IconButton
              color="inherit"
              onClick={handleSettingsClick}
              sx={{
                backgroundColor: currentPage.startsWith('settings') ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.1)',
                borderRadius: '8px',
                p: 1.5,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  transform: 'scale(1.05)',
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              <Settings />
            </IconButton>
          )}

          {/* Settings Menu */}
          {isManager && (
            <Menu
              anchorEl={settingsAnchor}
              open={Boolean(settingsAnchor)}
              onClose={handleSettingsClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                  border: '1px solid rgba(0,0,0,0.05)',
                }
              }}
            >
              <MenuItem 
                onClick={() => handleSettingsItemClick('settings-harddisks')}
                sx={{ px: 3, py: 2 }}
              >
                <ListItemIcon>
                  <Storage fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Hard Disks" 
                  secondary="Manage disk inventory"
                />
              </MenuItem>
              <MenuItem 
                onClick={() => handleSettingsItemClick('settings-team')}
                sx={{ px: 3, py: 2 }}
              >
                <ListItemIcon>
                  <People fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Team Members" 
                  secondary="Manage team access"
                />
              </MenuItem>
            </Menu>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopMenuBar;
