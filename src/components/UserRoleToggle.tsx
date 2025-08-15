import React, { useState } from 'react';
import {
  Box,
  Switch,
  Typography,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Alert,
  Card,
  CardContent,
  Chip,
  Avatar
} from '@mui/material';
import { Lock, Person, AdminPanelSettings } from '@mui/icons-material';

interface UserRoleToggleProps {
  isManager: boolean;
  onToggleRole: () => void;
}

const UserRoleToggle: React.FC<UserRoleToggleProps> = ({ isManager, onToggleRole }) => {
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const MANAGER_PASSWORD = 'ACP@16009';

  const handleToggleRole = () => {
    if (!isManager) {
      // Switching to manager mode - show password dialog
      setShowPasswordDialog(true);
    } else {
      // Switching to user mode - no password needed
      onToggleRole();
    }
  };

  const handlePasswordSubmit = () => {
    if (password === MANAGER_PASSWORD) {
      setPasswordError('');
      setShowSuccessMessage(true);
      setShowPasswordDialog(false);
      setPassword('');
      
      // Show success message briefly, then toggle role
      setTimeout(() => {
        setShowSuccessMessage(false);
        onToggleRole();
      }, 1500);
    } else {
      setPasswordError('Incorrect password. Please try again.');
    }
  };

  const handleCloseDialog = () => {
    setShowPasswordDialog(false);
    setPassword('');
    setPasswordError('');
  };

  return (
    <Box sx={{ mb: 4 }}>
      {/* Role Display Card */}
             <Card sx={{ 
         background: isManager 
           ? 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)' 
           : 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)',
         color: 'white',
         overflow: 'visible'
       }}>
        <CardContent sx={{ py: 3, px: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar 
                sx={{ 
                  bgcolor: 'white', 
                  color: isManager ? 'primary.main' : 'text.secondary',
                  width: 56,
                  height: 56,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
                }}
              >
                {isManager ? <AdminPanelSettings sx={{ fontSize: 28 }} /> : <Person sx={{ fontSize: 28 }} />}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {isManager ? 'Manager Mode' : 'User Mode'}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {isManager 
                    ? 'Full access to all features and settings' 
                    : 'Read-only access to view inventory and assignments'
                  }
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip
                label={isManager ? 'MANAGER' : 'USER'}
                color={isManager ? 'secondary' : 'default'}
                sx={{ 
                  fontWeight: 700,
                  backgroundColor: isManager ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.15)',
                  color: 'white',
                  '& .MuiChip-label': { px: 2 }
                }}
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={isManager}
                    onChange={handleToggleRole}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: 'white',
                        '&:hover': {
                          backgroundColor: 'rgba(255,255,255,0.08)',
                        },
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: 'white',
                      },
                    }}
                  />
                }
                label=""
                sx={{ m: 0 }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Success Message */}
      {showSuccessMessage && (
        <Alert 
          severity="success" 
          sx={{ 
            mt: 2,
            borderRadius: '8px',
            '& .MuiAlert-icon': { fontSize: 24 }
          }}
        >
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            Access granted! Switching to Manager Mode...
          </Typography>
        </Alert>
      )}

      {/* Password Dialog */}
      <Dialog 
        open={showPasswordDialog} 
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          }
        }}
      >
                 <DialogTitle sx={{ 
           textAlign: 'center', 
           pb: 1,
           background: 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)',
           color: 'white'
         }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Avatar sx={{ 
              bgcolor: 'white', 
              color: 'primary.main',
              width: 64,
              height: 64,
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)'
            }}>
              <Lock sx={{ fontSize: 32 }} />
            </Avatar>
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Manager Access Required
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, textAlign: 'center' }}>
            Please enter the manager password to access administrative features
          </Typography>
          
          <TextField
            fullWidth
            type="password"
            label="Manager Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!passwordError}
            helperText={passwordError}
            placeholder="Enter password"
            onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
            sx={{ mb: 2 }}
          />
          
          <Alert severity="info" sx={{ borderRadius: '8px' }}>
            <Typography variant="body2">
              <strong>Note:</strong> This action will grant you full access to manage hard disks, team members, and system settings.
            </Typography>
          </Alert>
        </DialogContent>
        
        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button 
            onClick={handleCloseDialog}
            variant="outlined"
            sx={{ px: 3, py: 1.5 }}
          >
            Cancel
          </Button>
                     <Button
             onClick={handlePasswordSubmit}
             variant="contained"
             disabled={!password.trim()}
             sx={{ 
               px: 3, 
               py: 1.5,
               background: 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)',
               '&:hover': {
                 background: 'linear-gradient(135deg, #d32f1a 0%, #f73b20 100%)',
               }
             }}
           >
            Access Manager Mode
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserRoleToggle;
