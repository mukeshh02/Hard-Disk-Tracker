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
import { ReturnModalProps } from '../types';

const ReturnModal: React.FC<ReturnModalProps> = ({
  open,
  onClose,
  onReturn,
  assignedDisks,
  teamMembers
}) => {
  const [selectedDiskId, setSelectedDiskId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleReturn = () => {
    if (selectedDiskId) {
      onReturn(selectedDiskId);
      setSelectedDiskId('');
      setSearchTerm('');
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedDiskId('');
    setSearchTerm('');
    onClose();
  };

  const selectedDisk = assignedDisks.find(disk => disk.id === selectedDiskId);

  const getTeamMemberName = (memberId: string | null) => {
    if (!memberId) return '-';
    const member = teamMembers.find(m => m.id === memberId);
    return member ? member.name : `Unknown (${memberId})`;
  };

  // Filter assigned disks based on search term
  const filteredAssignedDisks = useMemo(() => {
    if (!searchTerm.trim()) return assignedDisks;
    
    const searchLower = searchTerm.toLowerCase();
    return assignedDisks.filter(disk => 
      disk.id.toLowerCase().includes(searchLower) ||
      disk.name.toLowerCase().includes(searchLower) ||
      disk.company.toLowerCase().includes(searchLower) ||
      disk.storage.toLowerCase().includes(searchLower)
    );
  }, [assignedDisks, searchTerm]);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Return Hard Disk</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          {/* Search Bar */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search hard disks by name, ID, company, or storage..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
            <InputLabel>Select Hard Disk to Return</InputLabel>
            <Select
              value={selectedDiskId}
              label="Select Hard Disk to Return"
              onChange={(e) => setSelectedDiskId(e.target.value)}
            >
              {filteredAssignedDisks.map((disk) => (
                <MenuItem key={disk.id} value={disk.id}>
                  {disk.id} - {disk.name} ({disk.company}, {disk.storage}) (Assigned to: {getTeamMemberName(disk.assigned_to)})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {searchTerm && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Showing {filteredAssignedDisks.length} of {assignedDisks.length} assigned disks
            </Typography>
          )}

          {selectedDisk && (
            <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                <strong>Disk ID:</strong> {selectedDisk.id}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Name:</strong> {selectedDisk.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Company:</strong> {selectedDisk.company}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Storage:</strong> {selectedDisk.storage}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Currently Assigned to:</strong> {getTeamMemberName(selectedDisk.assigned_to)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Date Assigned:</strong> {selectedDisk.date_assigned}
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleReturn}
          variant="contained"
          color="secondary"
          disabled={!selectedDiskId}
        >
          Return
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReturnModal;
