import React, { useState, useMemo } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  TextField,
  InputAdornment
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { AssignModalProps } from '../types';

const AssignModal: React.FC<AssignModalProps> = ({
  open,
  onClose,
  onAssign,
  availableDisks,
  teamMembers
}) => {
  const [selectedDiskId, setSelectedDiskId] = useState('');
  const [selectedTeamMember, setSelectedTeamMember] = useState('');
  const [diskSearchTerm, setDiskSearchTerm] = useState('');
  const [memberSearchTerm, setMemberSearchTerm] = useState('');

  const handleAssign = () => {
    if (selectedDiskId && selectedTeamMember) {
      onAssign(selectedDiskId, selectedTeamMember);
      setSelectedDiskId('');
      setSelectedTeamMember('');
      setDiskSearchTerm('');
      setMemberSearchTerm('');
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedDiskId('');
    setSelectedTeamMember('');
    setDiskSearchTerm('');
    setMemberSearchTerm('');
    onClose();
  };

  // Filter available disks based on search term
  const filteredAvailableDisks = useMemo(() => {
    if (!diskSearchTerm.trim()) return availableDisks;
    
    const searchLower = diskSearchTerm.toLowerCase();
    return availableDisks.filter(disk => 
      disk.id.toLowerCase().includes(searchLower) ||
      disk.name.toLowerCase().includes(searchLower) ||
      disk.company.toLowerCase().includes(searchLower) ||
      disk.storage.toLowerCase().includes(searchLower)
    );
  }, [availableDisks, diskSearchTerm]);

  // Filter team members based on search term
  const filteredTeamMembers = useMemo(() => {
    if (!memberSearchTerm.trim()) return teamMembers;
    
    const searchLower = memberSearchTerm.toLowerCase();
    return teamMembers.filter(member => 
      member.id.toLowerCase().includes(searchLower) ||
      member.name.toLowerCase().includes(searchLower) ||
      member.role.toLowerCase().includes(searchLower)
    );
  }, [teamMembers, memberSearchTerm]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Assign Hard Disk</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {/* Hard Disk Search */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search hard disks by name, ID, company, or storage..."
            value={diskSearchTerm}
            onChange={(e) => setDiskSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Select Hard Disk</InputLabel>
            <Select
              value={selectedDiskId}
              label="Select Hard Disk"
              onChange={(e) => setSelectedDiskId(e.target.value)}
            >
              {filteredAvailableDisks.map((disk) => (
                <MenuItem key={disk.id} value={disk.id}>
                  {disk.id} - {disk.name} ({disk.company}, {disk.storage})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {diskSearchTerm && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Showing {filteredAvailableDisks.length} of {availableDisks.length} available disks
            </Typography>
          )}

          {/* Team Member Search */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search team members by name, ID, or role..."
            value={memberSearchTerm}
            onChange={(e) => setMemberSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Team Member</InputLabel>
            <Select
              value={selectedTeamMember}
              label="Select Team Member"
              onChange={(e) => setSelectedTeamMember(e.target.value)}
            >
              {filteredTeamMembers.map((member) => (
                <MenuItem key={member.id} value={member.id}>
                  {member.name} ({member.role})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {memberSearchTerm && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Showing {filteredTeamMembers.length} of {teamMembers.length} team members
            </Typography>
          )}

          {selectedDiskId && (
            <Typography variant="body2" color="text.secondary">
              Selected Disk: {selectedDiskId}
            </Typography>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleAssign}
          variant="contained"
          disabled={!selectedDiskId || !selectedTeamMember}
        >
          Assign
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssignModal;
