const express = require('express');
const router = express.Router();
const { runQuery, runSingleQuery, runCommand } = require('../database/database');

// Get all team members
router.get('/', async (req, res) => {
    try {
        const teamMembers = await runQuery('SELECT * FROM team_members ORDER BY name');
        res.json(teamMembers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single team member
router.get('/:id', async (req, res) => {
    try {
        const teamMember = await runSingleQuery('SELECT * FROM team_members WHERE id = ?', [req.params.id]);
        if (teamMember) {
            res.json(teamMember);
        } else {
            res.status(404).json({ error: 'Team member not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new team member
router.post('/', async (req, res) => {
    try {
        const { name, role } = req.body;
        
        // Generate new ID
        const existingMembers = await runQuery('SELECT id FROM team_members ORDER BY CAST(id AS INTEGER) DESC LIMIT 1');
        const lastId = existingMembers.length > 0 ? parseInt(existingMembers[0].id) : 0;
        const newId = String(lastId + 1);
        
        const result = await runCommand(
            'INSERT INTO team_members (id, name, role) VALUES (?, ?, ?)',
            [newId, name, role]
        );
        
        const newTeamMember = await runSingleQuery('SELECT * FROM team_members WHERE id = ?', [newId]);
        res.status(201).json(newTeamMember);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update team member
router.put('/:id', async (req, res) => {
    try {
        const { name, role } = req.body;
        const result = await runCommand(
            'UPDATE team_members SET name = ?, role = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [name, role, req.params.id]
        );
        
        if (result.changes > 0) {
            const updatedTeamMember = await runSingleQuery('SELECT * FROM team_members WHERE id = ?', [req.params.id]);
            res.json(updatedTeamMember);
        } else {
            res.status(404).json({ error: 'Team member not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete team member
router.delete('/:id', async (req, res) => {
    try {
        const result = await runCommand('DELETE FROM team_members WHERE id = ?', [req.params.id]);
        
        if (result.changes > 0) {
            res.json({ message: 'Team member deleted successfully' });
        } else {
            res.status(404).json({ error: 'Team member not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get team member's assigned hard disks
router.get('/:id/assignments', async (req, res) => {
    try {
        const assignments = await runQuery(`
            SELECT hd.* 
            FROM hard_disks hd 
            WHERE hd.assigned_to = ? AND hd.status = 'Assigned'
            ORDER BY hd.date_assigned DESC
        `, [req.params.id]);
        
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get team member's assignment history
router.get('/:id/history', async (req, res) => {
    try {
        const history = await runQuery(`
            SELECT ah.*, hd.name as disk_name 
            FROM assignment_history ah 
            LEFT JOIN hard_disks hd ON ah.disk_id = hd.id 
            WHERE ah.team_member_id = ? 
            ORDER BY ah.created_at DESC
        `, [req.params.id]);
        
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
