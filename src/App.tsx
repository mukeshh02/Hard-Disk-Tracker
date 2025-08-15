import React, { useState, useEffect } from 'react';
import {
  Container,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Box,
  Typography,
  Alert,
  Snackbar,
  CircularProgress
} from '@mui/material';
import { HardDisk, TeamMember } from './types';
import { apiService } from './services/api';
import HardDiskTable from './components/HardDiskTable';
import AssignModal from './components/AssignModal';
import ReturnModal from './components/ReturnModal';
import UserRoleToggle from './components/UserRoleToggle';
import TopMenuBar from './components/TopMenuBar';
import HowItWorks from './components/HowItWorks';
import SettingsModal from './components/SettingsModal';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [hardDisks, setHardDisks] = useState<HardDisk[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isManager, setIsManager] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'info'
  });

  // Load data from API on component mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load hard disks and team members in parallel
      const [hardDisksResponse, teamMembersResponse] = await Promise.all([
        apiService.getHardDisks(),
        apiService.getTeamMembers()
      ]);

      if (hardDisksResponse.error) {
        showSnackbar(`Error loading hard disks: ${hardDisksResponse.error}`, 'error');
      } else if (hardDisksResponse.data) {
        setHardDisks(hardDisksResponse.data);
      }

      if (teamMembersResponse.error) {
        showSnackbar(`Error loading team members: ${teamMembersResponse.error}`, 'error');
      } else if (teamMembersResponse.data) {
        setTeamMembers(teamMembersResponse.data);
      }
    } catch (error) {
      showSnackbar('Failed to load data from server', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message: string, severity: 'success' | 'error' | 'info' = 'info') => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const handleAssign = async (diskId: string, teamMemberId: string) => {
    try {
      const response = await apiService.assignHardDisk(diskId, teamMemberId);
      if (response.error) {
        showSnackbar(`Error assigning hard disk: ${response.error}`, 'error');
      } else if (response.data) {
        // Update local state
        setHardDisks(prevDisks =>
          prevDisks.map(disk =>
            disk.id === diskId ? response.data! : disk
          )
        );
        showSnackbar(`Hard disk ${diskId} assigned successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to assign hard disk', 'error');
    }
  };

  const handleReturn = async (diskId: string) => {
    try {
      const response = await apiService.returnHardDisk(diskId);
      if (response.error) {
        showSnackbar(`Error returning hard disk: ${response.error}`, 'error');
      } else if (response.data) {
        // Update local state
        setHardDisks(prevDisks =>
          prevDisks.map(disk =>
            disk.id === diskId ? response.data! : disk
          )
        );
        showSnackbar(`Hard disk ${diskId} returned successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to return hard disk', 'error');
    }
  };

  const handleAddHardDisk = async (newHardDisk: { name: string; company: string; storage: string }) => {
    try {
      const response = await apiService.createHardDisk(newHardDisk);
      if (response.error) {
        showSnackbar(`Error adding hard disk: ${response.error}`, 'error');
      } else if (response.data) {
        setHardDisks(prev => [...prev, response.data!]);
        showSnackbar(`Hard disk ${response.data.id} added successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to add hard disk', 'error');
    }
  };

  const handleAddTeamMember = async (newTeamMember: { name: string; role: 'Manager' | 'User' }) => {
    try {
      const response = await apiService.createTeamMember(newTeamMember);
      if (response.error) {
        showSnackbar(`Error adding team member: ${response.error}`, 'error');
      } else if (response.data) {
        setTeamMembers(prev => [...prev, response.data!]);
        showSnackbar(`Team member ${response.data.name} added successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to add team member', 'error');
    }
  };

  const handleUpdateHardDisk = async (diskId: string, updatedData: { name: string; company: string; storage: string }) => {
    try {
      const response = await apiService.updateHardDisk(diskId, updatedData);
      if (response.error) {
        showSnackbar(`Error updating hard disk: ${response.error}`, 'error');
      } else if (response.data) {
        setHardDisks(prevDisks =>
          prevDisks.map(disk =>
            disk.id === diskId ? response.data! : disk
          )
        );
        showSnackbar(`Hard disk ${diskId} updated successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to update hard disk', 'error');
    }
  };

  const handleUpdateTeamMember = async (memberId: string, updatedData: { name: string; role: 'Manager' | 'User' }) => {
    try {
      const response = await apiService.updateTeamMember(memberId, updatedData);
      if (response.error) {
        showSnackbar(`Error updating team member: ${response.error}`, 'error');
      } else if (response.data) {
        setTeamMembers(prevMembers =>
          prevMembers.map(member =>
            member.id === memberId ? response.data! : member
          )
        );
        showSnackbar(`Team member ${updatedData.name} updated successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to update team member', 'error');
    }
  };

  const handleDeleteHardDisk = async (diskId: string) => {
    try {
      const response = await apiService.deleteHardDisk(diskId);
      if (response.error) {
        showSnackbar(`Error deleting hard disk: ${response.error}`, 'error');
      } else {
        setHardDisks(prevDisks => prevDisks.filter(disk => disk.id !== diskId));
        showSnackbar(`Hard disk ${diskId} deleted successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to delete hard disk', 'error');
    }
  };

  const handleDeleteTeamMember = async (memberId: string) => {
    try {
      const response = await apiService.deleteTeamMember(memberId);
      if (response.error) {
        showSnackbar(`Error deleting team member: ${response.error}`, 'error');
      } else {
        setTeamMembers(prevMembers => prevMembers.filter(member => member.id !== memberId));
        showSnackbar(`Team member deleted successfully`, 'success');
      }
    } catch (error) {
      showSnackbar('Failed to delete team member', 'error');
    }
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const availableDisks = hardDisks.filter(disk => disk.status === 'Available');
  const assignedDisks = hardDisks.filter(disk => disk.status === 'Assigned');

  const renderCurrentPage = () => {
    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <CircularProgress size={60} />
        </Box>
      );
    }

    switch (currentPage) {
      case 'dashboard':
        return (
          <Box>
            <UserRoleToggle
              isManager={isManager}
              onToggleRole={() => setIsManager(!isManager)}
            />
            <HardDiskTable
              hardDisks={hardDisks}
              teamMembers={teamMembers}
              isManager={isManager}
              onAssign={() => setAssignModalOpen(true)}
              onReturn={() => setReturnModalOpen(true)}
            />
          </Box>
        );
      case 'how-it-works':
        return <HowItWorks />;
      case 'settings-harddisks':
      case 'settings-team':
        return (
          <Box sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>
              Settings
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Use the settings button in the top menu to manage hard disks and team members.
            </Typography>
          </Box>
        );
      default:
        return (
          <Box>
            <UserRoleToggle
              isManager={isManager}
              onToggleRole={() => setIsManager(!isManager)}
            />
            <HardDiskTable
              hardDisks={hardDisks}
              teamMembers={teamMembers}
              isManager={isManager}
              onAssign={() => setAssignModalOpen(true)}
              onReturn={() => setReturnModalOpen(true)}
            />
          </Box>
        );
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TopMenuBar 
        onNavigate={handleNavigate} 
        currentPage={currentPage} 
        onSettingsClick={() => setSettingsModalOpen(true)}
        isManager={isManager}
      />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {currentPage === 'dashboard' && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h3" component="h1" gutterBottom align="center">
              🖥️ Hard Disk Tracking System
            </Typography>
            <Typography variant="h6" color="text.secondary" align="center">
              Internal Office Management System
            </Typography>
          </Box>
        )}

        {renderCurrentPage()}

        <AssignModal
          open={assignModalOpen}
          onClose={() => setAssignModalOpen(false)}
          onAssign={handleAssign}
          availableDisks={availableDisks}
          teamMembers={teamMembers}
        />

        <ReturnModal
          open={returnModalOpen}
          onClose={() => setReturnModalOpen(false)}
          onReturn={handleReturn}
          assignedDisks={assignedDisks}
          teamMembers={teamMembers}
        />

        <SettingsModal
          open={settingsModalOpen}
          onClose={() => setSettingsModalOpen(false)}
          onAddHardDisk={handleAddHardDisk}
          onAddTeamMember={handleAddTeamMember}
          onUpdateHardDisk={handleUpdateHardDisk}
          onUpdateTeamMember={handleUpdateTeamMember}
          onDeleteHardDisk={handleDeleteHardDisk}
          onDeleteTeamMember={handleDeleteTeamMember}
          hardDisks={hardDisks}
          teamMembers={teamMembers}
        />

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        >
          <Alert
            onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </ThemeProvider>
  );
}

export default App;
