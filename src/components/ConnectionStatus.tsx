import React, { useState, useEffect } from 'react';
import { Chip, Box, Tooltip } from '@mui/material';
import { Wifi, WifiOff, Sync } from '@mui/icons-material';
import { apiService } from '../services/api';

const ConnectionStatus: React.FC = () => {
  const [status, setStatus] = useState<'connected' | 'disconnected' | 'checking'>('checking');

  useEffect(() => {
    const checkConnection = async () => {
      try {
        setStatus('checking');
        const response = await apiService.healthCheck();
        setStatus(response.error ? 'disconnected' : 'connected');
      } catch (error) {
        setStatus('disconnected');
      }
    };

    // Check immediately
    checkConnection();

    // Check every 30 seconds
    const interval = setInterval(checkConnection, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (status) {
      case 'connected':
        return {
          label: 'Connected',
          color: 'success' as const,
          icon: <Wifi sx={{ fontSize: 16 }} />,
          bgColor: 'rgba(5, 150, 105, 0.1)',
          borderColor: 'rgba(5, 150, 105, 0.3)',
          textColor: '#059669'
        };
      case 'disconnected':
        return {
          label: 'Disconnected',
          color: 'error' as const,
          icon: <WifiOff sx={{ fontSize: 16 }} />,
          bgColor: 'rgba(220, 38, 38, 0.1)',
          borderColor: 'rgba(220, 38, 38, 0.3)',
          textColor: '#dc2626'
        };
      case 'checking':
        return {
          label: 'Checking...',
          color: 'info' as const,
          icon: <Sync sx={{ fontSize: 16, animation: 'spin 1s linear infinite' }} />,
          bgColor: 'rgba(8, 145, 178, 0.1)',
          borderColor: 'rgba(8, 145, 178, 0.3)',
          textColor: '#0891b2'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <Box sx={{ position: 'relative' }}>
      <Tooltip 
        title={`Backend Status: ${config.label}`}
        placement="bottom"
        arrow
      >
        <Chip
          icon={config.icon}
          label={config.label}
          size="small"
          sx={{
            backgroundColor: config.bgColor,
            color: config.textColor,
            border: `1px solid ${config.borderColor}`,
            fontWeight: 600,
            fontSize: '0.75rem',
            height: '28px',
            '& .MuiChip-label': {
              px: 1.5,
            },
            '& .MuiChip-icon': {
              color: config.textColor,
            },
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              backgroundColor: config.bgColor,
              transform: 'scale(1.05)',
            }
          }}
        />
      </Tooltip>
      
      {/* CSS for spinning animation */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </Box>
  );
};

export default ConnectionStatus;
