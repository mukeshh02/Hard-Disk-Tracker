import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  InputAdornment,
  IconButton
} from '@mui/material';
import { Add, Search, Edit, Save, Cancel, Delete } from '@mui/icons-material';
import { SettingsModalProps } from '../types';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  onAddHardDisk,
  onAddTeamMember,
  onUpdateHardDisk,
  onUpdateTeamMember,
  onDeleteHardDisk,
  onDeleteTeamMember,
  hardDisks,
  teamMembers
}) => {
  const [tabValue, setTabValue] = useState(0);
  const [newHardDisk, setNewHardDisk] = useState({
    name: '',
    company: '',
    storage: ''
  });
  const [newTeamMember, setNewTeamMember] = useState({
    name: '',
    role: 'User' as 'Manager' | 'User'
  });
  const [hardDiskSearch, setHardDiskSearch] = useState('');
  const [teamMemberSearch, setTeamMemberSearch] = useState('');
  
  // Edit states for hard disks
  const [editingHardDisk, setEditingHardDisk] = useState<string | null>(null);
  const [editHardDiskData, setEditHardDiskData] = useState({
    name: '',
    company: '',
    storage: ''
  });
  
  // Edit states for team members
  const [editingTeamMember, setEditingTeamMember] = useState<string | null>(null);
  const [editTeamMemberData, setEditTeamMemberData] = useState({
    name: '',
    role: 'User' as 'Manager' | 'User'
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleAddHardDisk = () => {
    if (newHardDisk.name && newHardDisk.company && newHardDisk.storage) {
      onAddHardDisk(newHardDisk);
      setNewHardDisk({ name: '', company: '', storage: '' });
    }
  };

  const handleAddTeamMember = () => {
    if (newTeamMember.name) {
      onAddTeamMember(newTeamMember);
      setNewTeamMember({ name: '', role: 'User' });
    }
  };

  // Hard disk edit handlers
  const handleEditHardDisk = (diskId: string) => {
    const disk = hardDisks.find(d => d.id === diskId);
    if (disk) {
      setEditingHardDisk(diskId);
      setEditHardDiskData({
        name: disk.name,
        company: disk.company,
        storage: disk.storage
      });
    }
  };

  const handleSaveHardDisk = (diskId: string) => {
    if (editHardDiskData.name && editHardDiskData.company && editHardDiskData.storage) {
      onUpdateHardDisk(diskId, editHardDiskData);
      setEditingHardDisk(null);
      setEditHardDiskData({ name: '', company: '', storage: '' });
    }
  };

  const handleCancelEditHardDisk = () => {
    setEditingHardDisk(null);
    setEditHardDiskData({ name: '', company: '', storage: '' });
  };

  // Team member edit handlers
  const handleEditTeamMember = (memberId: string) => {
    const member = teamMembers.find(m => m.id === memberId);
    if (member) {
      setEditingTeamMember(memberId);
      setEditTeamMemberData({
        name: member.name,
        role: member.role
      });
    }
  };

  const handleSaveTeamMember = (memberId: string) => {
    if (editTeamMemberData.name) {
      onUpdateTeamMember(memberId, editTeamMemberData);
      setEditingTeamMember(null);
      setEditTeamMemberData({ name: '', role: 'User' });
    }
  };

  const handleCancelEditTeamMember = () => {
    setEditingTeamMember(null);
    setEditTeamMemberData({ name: '', role: 'User' });
  };

  const handleClose = () => {
    setNewHardDisk({ name: '', company: '', storage: '' });
    setNewTeamMember({ name: '', role: 'User' });
    setTabValue(0);
    setHardDiskSearch('');
    setTeamMemberSearch('');
    setEditingHardDisk(null);
    setEditingTeamMember(null);
    setEditHardDiskData({ name: '', company: '', storage: '' });
    setEditTeamMemberData({ name: '', role: 'User' });
    onClose();
  };

  const filteredHardDisks = hardDisks.filter(disk =>
    disk.name.toLowerCase().includes(hardDiskSearch.toLowerCase()) ||
    disk.company.toLowerCase().includes(hardDiskSearch.toLowerCase()) ||
    disk.storage.toLowerCase().includes(hardDiskSearch.toLowerCase())
  );

  const filteredTeamMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(teamMemberSearch.toLowerCase())
  );

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle>Settings</DialogTitle>
      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="Hard Disks" />
            <Tab label="Team Members" />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box>
              <Typography variant="h6" gutterBottom>
                Add New Hard Disk
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2, mb: 3 }}>
                <TextField
                  fullWidth
                  label="Disk Name"
                  value={newHardDisk.name}
                  onChange={(e) => setNewHardDisk(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Main Server Disk"
                />
                <TextField
                  fullWidth
                  label="Company"
                  value={newHardDisk.company}
                  onChange={(e) => setNewHardDisk(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="e.g., Western Digital"
                />
                <TextField
                  fullWidth
                  label="Storage"
                  value={newHardDisk.storage}
                  onChange={(e) => setNewHardDisk(prev => ({ ...prev, storage: e.target.value }))}
                  placeholder="e.g., 1TB SSD"
                />
              </Box>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddHardDisk}
                disabled={!newHardDisk.name || !newHardDisk.company || !newHardDisk.storage}
              >
                Add Hard Disk
              </Button>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom>
                Current Hard Disks ({hardDisks.length})
              </Typography>
              <TextField
                fullWidth
                placeholder="Search hard disks..."
                value={hardDiskSearch}
                onChange={(e) => setHardDiskSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
              <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                <List dense>
                  {filteredHardDisks.map((disk) => (
                    <ListItem key={disk.id}>
                      {editingHardDisk === disk.id ? (
                        <Box sx={{ width: '100%' }}>
                          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, mb: 1 }}>
                            <TextField
                              size="small"
                              label="Name"
                              value={editHardDiskData.name}
                              onChange={(e) => setEditHardDiskData(prev => ({ ...prev, name: e.target.value }))}
                            />
                            <TextField
                              size="small"
                              label="Company"
                              value={editHardDiskData.company}
                              onChange={(e) => setEditHardDiskData(prev => ({ ...prev, company: e.target.value }))}
                            />
                            <TextField
                              size="small"
                              label="Storage"
                              value={editHardDiskData.storage}
                              onChange={(e) => setEditHardDiskData(prev => ({ ...prev, storage: e.target.value }))}
                            />
                          </Box>
                                                     <Box sx={{ display: 'flex', gap: 1 }}>
                             <IconButton
                               size="small"
                               color="primary"
                               onClick={() => handleSaveHardDisk(disk.id)}
                               disabled={!editHardDiskData.name || !editHardDiskData.company || !editHardDiskData.storage}
                             >
                               <Save />
                             </IconButton>
                             <IconButton
                               size="small"
                               color="error"
                               onClick={handleCancelEditHardDisk}
                             >
                               <Cancel />
                             </IconButton>
                             <IconButton
                               size="small"
                               color="error"
                               onClick={() => {
                                 if (window.confirm(`Are you sure you want to delete hard disk ${disk.id}?`)) {
                                   onDeleteHardDisk(disk.id);
                                 }
                               }}
                             >
                               <Delete />
                             </IconButton>
                           </Box>
                        </Box>
                      ) : (
                        <>
                          <ListItemText
                            primary={`${disk.id} - ${disk.name}`}
                            secondary={`${disk.company} • ${disk.storage} • ${disk.status}`}
                          />
                          <ListItemSecondaryAction>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Chip 
                                label={disk.status} 
                                size="small" 
                                color={disk.status === 'Available' ? 'success' : 'warning'} 
                              />
                              <IconButton
                                size="small"
                                onClick={() => handleEditHardDisk(disk.id)}
                              >
                                <Edit />
                              </IconButton>
                            </Box>
                          </ListItemSecondaryAction>
                        </>
                      )}
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Box>
          </Box>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <Box>
              <Typography variant="h6" gutterBottom>
                Add New Team Member
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
                <TextField
                  fullWidth
                  label="Team Member Name"
                  value={newTeamMember.name}
                  onChange={(e) => setNewTeamMember(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., John Smith"
                />
                <FormControl fullWidth>
                  <InputLabel>Role</InputLabel>
                  <Select
                    value={newTeamMember.role}
                    label="Role"
                    onChange={(e) => setNewTeamMember(prev => ({ ...prev, role: e.target.value as 'Manager' | 'User' }))}
                  >
                    <MenuItem value="User">User</MenuItem>
                    <MenuItem value="Manager">Manager</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={handleAddTeamMember}
                disabled={!newTeamMember.name}
              >
                Add Team Member
              </Button>
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom>
                Current Team Members ({teamMembers.length})
              </Typography>
              <TextField
                fullWidth
                placeholder="Search team members..."
                value={teamMemberSearch}
                onChange={(e) => setTeamMemberSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
              <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                <List dense>
                  {filteredTeamMembers.map((member) => (
                    <ListItem key={member.id}>
                      {editingTeamMember === member.id ? (
                        <Box sx={{ width: '100%' }}>
                          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mb: 1 }}>
                            <TextField
                              size="small"
                              label="Name"
                              value={editTeamMemberData.name}
                              onChange={(e) => setEditTeamMemberData(prev => ({ ...prev, name: e.target.value }))}
                            />
                            <FormControl size="small">
                              <InputLabel>Role</InputLabel>
                              <Select
                                value={editTeamMemberData.role}
                                label="Role"
                                onChange={(e) => setEditTeamMemberData(prev => ({ ...prev, role: e.target.value as 'Manager' | 'User' }))}
                              >
                                <MenuItem value="User">User</MenuItem>
                                <MenuItem value="Manager">Manager</MenuItem>
                              </Select>
                            </FormControl>
                          </Box>
                                                     <Box sx={{ display: 'flex', gap: 1 }}>
                             <IconButton
                               size="small"
                               color="primary"
                               onClick={() => handleSaveTeamMember(member.id)}
                               disabled={!editTeamMemberData.name}
                             >
                               <Save />
                             </IconButton>
                             <IconButton
                               size="small"
                               color="error"
                               onClick={handleCancelEditTeamMember}
                             >
                               <Cancel />
                             </IconButton>
                             <IconButton
                               size="small"
                               color="error"
                               onClick={() => {
                                 if (window.confirm(`Are you sure you want to delete team member ${member.name}?`)) {
                                   onDeleteTeamMember(member.id);
                                 }
                               }}
                             >
                               <Delete />
                             </IconButton>
                           </Box>
                        </Box>
                      ) : (
                        <>
                          <ListItemText
                            primary={member.name}
                            secondary={member.role}
                          />
                          <ListItemSecondaryAction>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Chip 
                                label={member.role} 
                                size="small" 
                                color={member.role === 'Manager' ? 'primary' : 'default'} 
                              />
                              <IconButton
                                size="small"
                                onClick={() => handleEditTeamMember(member.id)}
                              >
                                <Edit />
                              </IconButton>
                            </Box>
                          </ListItemSecondaryAction>
                        </>
                      )}
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Box>
          </Box>
        </TabPanel>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default SettingsModal;
