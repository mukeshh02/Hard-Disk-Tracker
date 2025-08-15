import React, { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  Search, 
  Storage, 
  Person, 
  CalendarToday,
  Assignment,
  CheckCircle,
  Warning
} from '@mui/icons-material';
import { HardDisk, TeamMember } from '../types';

interface HardDiskTableProps {
  hardDisks: HardDisk[];
  teamMembers: TeamMember[];
  isManager: boolean;
  onAssign: () => void;
  onReturn: () => void;
}

const HardDiskTable: React.FC<HardDiskTableProps> = ({
  hardDisks,
  teamMembers,
  isManager,
  onAssign,
  onReturn
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: string) => {
    return status === 'Available' ? 'success' : 'warning';
  };

  const getTeamMemberName = (memberId: string | null) => {
    if (!memberId) return '-';
    const member = teamMembers.find(m => m.id === memberId);
    return member ? member.name : `Unknown (${memberId})`;
  };

  // Filter hard disks based on search term
  const filteredHardDisks = useMemo(() => {
    if (!searchTerm.trim()) return hardDisks;
    
    const searchLower = searchTerm.toLowerCase();
    return hardDisks.filter(disk => 
      disk.id.toLowerCase().includes(searchLower) ||
      disk.name.toLowerCase().includes(searchLower) ||
      disk.company.toLowerCase().includes(searchLower) ||
      disk.storage.toLowerCase().includes(searchLower) ||
      disk.status.toLowerCase().includes(searchLower) ||
      getTeamMemberName(disk.assigned_to).toLowerCase().includes(searchLower)
    );
  }, [hardDisks, searchTerm, teamMembers]);

  // Statistics
  const totalDisks = hardDisks.length;
  const availableDisks = hardDisks.filter(disk => disk.status === 'Available').length;
  const assignedDisks = hardDisks.filter(disk => disk.status === 'Assigned').length;

  return (
    <Box>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
              Hard Disk Inventory
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage and track your professional hard disk assets
            </Typography>
          </Box>
          {isManager && (
            <Box sx={{ display: 'flex', gap: 2 }}>
                             <Button
                 variant="contained"
                 color="primary"
                 startIcon={<Assignment />}
                 onClick={onAssign}
                 disabled={!hardDisks.some(disk => disk.status === 'Available')}
                 sx={{ 
                   px: 3, 
                   py: 1.5,
                   background: 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)',
                   '&:hover': {
                     background: 'linear-gradient(135deg, #d32f1a 0%, #f73b20 100%)',
                   }
                 }}
               >
                Assign Disk
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<CheckCircle />}
                onClick={onReturn}
                disabled={!hardDisks.some(disk => disk.status === 'Assigned')}
                sx={{ px: 3, py: 1.5 }}
              >
                Return Disk
              </Button>
            </Box>
          )}
        </Box>

        {/* Statistics Cards */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, 
          gap: 3, 
          mb: 4 
        }}>
                     <Card sx={{ 
             background: 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)',
             color: 'white'
           }}>
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
              <Storage sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {totalDisks}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Total Hard Disks
              </Typography>
            </CardContent>
          </Card>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
            color: 'white'
          }}>
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
              <CheckCircle sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {availableDisks}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Available for Assignment
              </Typography>
            </CardContent>
          </Card>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #d97706 0%, #fbbf24 100%)',
            color: 'white'
          }}>
            <CardContent sx={{ textAlign: 'center', py: 3 }}>
              <Person sx={{ fontSize: 40, mb: 1, opacity: 0.9 }} />
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {assignedDisks}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Currently Assigned
              </Typography>
            </CardContent>
          </Card>
        </Box>

        {/* Search Section */}
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ py: 3 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search hard disks by ID, name, company, storage, status, or assigned to..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="primary" />
                  </InputAdornment>
                ),
              }}
              sx={{ maxWidth: 600 }}
            />
            {searchTerm && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
                Showing {filteredHardDisks.length} of {hardDisks.length} hard disks
              </Typography>
            )}
          </CardContent>
        </Card>
      </Box>

      {/* Table Section */}
      <Card sx={{ overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'primary.main' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Disk ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Company</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Storage</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Status</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Assigned To</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Date Assigned</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Date Returned</TableCell>
                {isManager && (
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', py: 2 }}>Actions</TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredHardDisks.map((disk) => (
                <TableRow key={disk.id} hover sx={{ '&:hover': { backgroundColor: 'rgba(26, 35, 126, 0.04)' } }}>
                  <TableCell sx={{ fontWeight: 'bold', py: 2 }}>{disk.id}</TableCell>
                  <TableCell sx={{ py: 2 }}>{disk.name}</TableCell>
                  <TableCell sx={{ py: 2 }}>{disk.company}</TableCell>
                  <TableCell sx={{ py: 2 }}>{disk.storage}</TableCell>
                  <TableCell sx={{ py: 2 }}>
                    <Chip
                      label={disk.status}
                      color={getStatusColor(disk.status) as any}
                      size="small"
                      icon={disk.status === 'Available' ? <CheckCircle /> : <Warning />}
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell sx={{ py: 2 }}>
                    {disk.assigned_to ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                        {getTeamMemberName(disk.assigned_to)}
                      </Box>
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell sx={{ py: 2 }}>
                    {disk.date_assigned ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                        {disk.date_assigned}
                      </Box>
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell sx={{ py: 2 }}>
                    {disk.date_returned ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                        {disk.date_returned}
                      </Box>
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  {isManager && (
                    <TableCell sx={{ py: 2 }}>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="Assign Disk">
                          <IconButton
                            size="small"
                            color="primary"
                            disabled={disk.status === 'Assigned'}
                            onClick={onAssign}
                            sx={{ 
                              backgroundColor: 'primary.light',
                              color: 'white',
                              '&:hover': { backgroundColor: 'primary.main' }
                            }}
                          >
                            <Assignment fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Return Disk">
                          <IconButton
                            size="small"
                            color="secondary"
                            disabled={disk.status === 'Available'}
                            onClick={onReturn}
                            sx={{ 
                              backgroundColor: 'secondary.light',
                              color: 'white',
                              '&:hover': { backgroundColor: 'secondary.main' }
                            }}
                          >
                            <CheckCircle fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Footer Section */}
      <Box sx={{ mt: 3, textAlign: 'center' }}>
        {!isManager && (
          <Typography variant="body2" color="text.secondary" sx={{ 
            backgroundColor: 'background.paper',
            py: 2,
            px: 3,
            borderRadius: '8px',
            border: '1px solid rgba(0,0,0,0.08)'
          }}>
            📋 Read-only mode - Contact a manager for assignments and modifications
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default HardDiskTable;
