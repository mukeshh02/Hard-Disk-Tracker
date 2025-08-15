const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/hard-disks', require('./routes/hardDisks'));
app.use('/api/team-members', require('./routes/teamMembers'));

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Hard Disk Tracker API is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({ 
        message: 'Hard Disk Tracker API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            hardDisks: '/api/hard-disks',
            teamMembers: '/api/team-members'
        },
        documentation: {
            hardDisks: {
                'GET /api/hard-disks': 'Get all hard disks',
                'GET /api/hard-disks/:id': 'Get single hard disk',
                'POST /api/hard-disks': 'Create new hard disk',
                'PUT /api/hard-disks/:id': 'Update hard disk',
                'DELETE /api/hard-disks/:id': 'Delete hard disk',
                'PATCH /api/hard-disks/:id/assign': 'Assign hard disk to team member',
                'PATCH /api/hard-disks/:id/return': 'Return hard disk',
                'GET /api/hard-disks/:id/history': 'Get assignment history'
            },
            teamMembers: {
                'GET /api/team-members': 'Get all team members',
                'GET /api/team-members/:id': 'Get single team member',
                'POST /api/team-members': 'Create new team member',
                'PUT /api/team-members/:id': 'Update team member',
                'DELETE /api/team-members/:id': 'Delete team member',
                'GET /api/team-members/:id/assignments': 'Get team member assignments',
                'GET /api/team-members/:id/history': 'Get team member history'
            }
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!',
        message: err.message 
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ 
        error: 'Endpoint not found',
        message: `The endpoint ${req.originalUrl} does not exist`,
        availableEndpoints: {
            root: '/',
            health: '/api/health',
            hardDisks: '/api/hard-disks',
            teamMembers: '/api/team-members'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📚 API Documentation: http://localhost:${PORT}/`);
    console.log(`💾 Database: SQLite (hard_disk_tracker.db)`);
});

module.exports = app;
