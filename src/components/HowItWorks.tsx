import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip
} from '@mui/material';
import {
  Storage,
  Assignment,
  CheckCircle,
  Settings,
  Security,
  TrendingUp,
  Group,
  Dashboard
} from '@mui/icons-material';

const HowItWorks: React.FC = () => {
  const features = [
    {
      icon: <Storage sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Inventory Management',
      description: 'Track all your hard disk assets with detailed information including storage capacity, manufacturer, and current status.',
      color: 'primary'
    },
    {
      icon: <Assignment sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'Assignment System',
      description: 'Easily assign hard disks to team members with automatic tracking of assignment dates and return status.',
      color: 'secondary'
    },
    {
      icon: <CheckCircle sx={{ fontSize: 40, color: 'success.main' }} />,
      title: 'Return Tracking',
      description: 'Monitor when hard disks are returned and maintain a complete audit trail of all asset movements.',
      color: 'success'
    },
    {
      icon: <Settings sx={{ fontSize: 40, color: 'info.main' }} />,
      title: 'Role-Based Access',
      description: 'Secure system with manager and user roles. Only managers can modify inventory and assignments.',
      color: 'info'
    }
  ];

  const steps = [
    {
      step: '01',
      title: 'Access Dashboard',
      description: 'View your current hard disk inventory and status at a glance.',
      icon: <Dashboard sx={{ fontSize: 24 }} />
    },
    {
      step: '02',
      title: 'Assign Disks',
      description: 'Managers can assign available hard disks to team members with one click.',
      icon: <Assignment sx={{ fontSize: 24 }} />
    },
    {
      step: '03',
      title: 'Track Usage',
      description: 'Monitor which disks are assigned, to whom, and for how long.',
      icon: <TrendingUp sx={{ fontSize: 24 }} />
    },
    {
      step: '04',
      title: 'Return Process',
      description: 'When disks are returned, update their status to make them available again.',
      icon: <CheckCircle sx={{ fontSize: 24 }} />
    }
  ];

  return (
    <Box sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 3 }}>
          How It Works
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
          Akash Camera Production's professional hard disk management system simplifies asset tracking, 
          assignment, and monitoring for your team.
        </Typography>
      </Box>

      {/* Features Grid */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Key Features
        </Typography>
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, 
          gap: 3 
        }}>
          {features.map((feature, index) => (
            <Card key={index} sx={{ 
              height: '100%',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              }
            }}>
              <CardContent sx={{ p: 4, textAlign: 'center', height: '100%' }}>
                <Box sx={{ mb: 3 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Process Steps */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Simple 4-Step Process
        </Typography>
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, 
          gap: 3 
        }}>
          {steps.map((step, index) => (
            <Card key={index} sx={{ 
              textAlign: 'center',
              position: 'relative',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              }
            }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ 
                  position: 'relative',
                  mb: 2,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}>
                                     <Box sx={{
                     width: 60,
                     height: 60,
                     borderRadius: '50%',
                     background: 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)',
                     color: 'white',
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                     fontWeight: 700,
                     fontSize: '1.25rem',
                     mb: 2
                   }}>
                    {step.step}
                  </Box>
                </Box>
                <Box sx={{ mb: 2 }}>
                  {step.icon}
                </Box>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 1 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  {step.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Benefits Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, textAlign: 'center' }}>
          Why Choose Our System?
        </Typography>
        <Card sx={{ background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, 
              gap: 4 
            }}>
              <Box>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}>
                  For Managers
                </Typography>
                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Security color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Full administrative control" 
                      secondary="Manage inventory, team members, and system settings"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <TrendingUp color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Real-time monitoring" 
                      secondary="Track all asset movements and assignments instantly"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircle color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Audit trail" 
                      secondary="Complete history of all operations and changes"
                    />
                  </ListItem>
                </List>
              </Box>
              
              <Box>
                <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2, color: 'secondary.main' }}>
                  For Users
                </Typography>
                <List dense>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Dashboard color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Easy access to information" 
                      secondary="View assigned disks and current inventory status"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Group color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Team collaboration" 
                      secondary="See who has which disks and when they were assigned"
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Storage color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Asset visibility" 
                      secondary="Clear overview of all available and assigned resources"
                    />
                  </ListItem>
                </List>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Call to Action */}
      <Box sx={{ textAlign: 'center' }}>
                 <Card sx={{ 
           background: 'linear-gradient(135deg, #f73b20 0%, #ff6b4a 100%)',
           color: 'white',
           maxWidth: 600,
           mx: 'auto'
         }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" component="h3" sx={{ fontWeight: 700, mb: 2 }}>
              Ready to Get Started?
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9, mb: 3 }}>
              Switch to Manager Mode to start managing your hard disk inventory, or explore the dashboard to view current status.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Chip 
                label="Dashboard" 
                color="secondary" 
                sx={{ 
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 600
                }}
              />
              <Chip 
                label="Manager Mode" 
                color="secondary" 
                sx={{ 
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 600
                }}
              />
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default HowItWorks;
