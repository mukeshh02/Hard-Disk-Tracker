const express = require('express');
const router = express.Router();
const { runQuery, runSingleQuery, runCommand } = require('../database/database');

// Get all hard disks
router.get('/', async (req, res) => {
    try {
        const hardDisks = await runQuery('SELECT * FROM hard_disks ORDER BY id');
        res.json(hardDisks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single hard disk
router.get('/:id', async (req, res) => {
    try {
        const hardDisk = await runSingleQuery('SELECT * FROM hard_disks WHERE id = ?', [req.params.id]);
        if (hardDisk) {
            res.json(hardDisk);
        } else {
            res.status(404).json({ error: 'Hard disk not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new hard disk
router.post('/', async (req, res) => {
    try {
        const { name, company, storage } = req.body;
        
        // Generate new ID
        const existingDisks = await runQuery('SELECT id FROM hard_disks ORDER BY id DESC LIMIT 1');
        const lastId = existingDisks.length > 0 ? existingDisks[0].id : 'HD000';
        const lastNumber = parseInt(lastId.replace('HD', ''));
        const newId = `HD${String(lastNumber + 1).padStart(3, '0')}`;
        
        const result = await runCommand(
            'INSERT INTO hard_disks (id, name, company, storage) VALUES (?, ?, ?, ?)',
            [newId, name, company, storage]
        );
        
        const newHardDisk = await runSingleQuery('SELECT * FROM hard_disks WHERE id = ?', [newId]);
        res.status(201).json(newHardDisk);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update hard disk
router.put('/:id', async (req, res) => {
    try {
        const { name, company, storage } = req.body;
        const result = await runCommand(
            'UPDATE hard_disks SET name = ?, company = ?, storage = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [name, company, storage, req.params.id]
        );
        
        if (result.changes > 0) {
            const updatedHardDisk = await runSingleQuery('SELECT * FROM hard_disks WHERE id = ?', [req.params.id]);
            res.json(updatedHardDisk);
        } else {
            res.status(404).json({ error: 'Hard disk not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete hard disk
router.delete('/:id', async (req, res) => {
    try {
        const result = await runCommand('DELETE FROM hard_disks WHERE id = ?', [req.params.id]);
        
        if (result.changes > 0) {
            res.json({ message: 'Hard disk deleted successfully' });
        } else {
            res.status(404).json({ error: 'Hard disk not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Assign hard disk
router.patch('/:id/assign', async (req, res) => {
    try {
        const { teamMemberId } = req.body;
        const today = new Date().toLocaleDateString();
        
        const result = await runCommand(
            'UPDATE hard_disks SET status = ?, assigned_to = ?, date_assigned = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            ['Assigned', teamMemberId, today, req.params.id]
        );
        
        if (result.changes > 0) {
            // Log assignment in history
            await runCommand(
                'INSERT INTO assignment_history (disk_id, team_member_id, action, date) VALUES (?, ?, ?, ?)',
                [req.params.id, teamMemberId, 'Assigned', today]
            );
            
            const updatedHardDisk = await runSingleQuery('SELECT * FROM hard_disks WHERE id = ?', [req.params.id]);
            res.json(updatedHardDisk);
        } else {
            res.status(404).json({ error: 'Hard disk not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Return hard disk
router.patch('/:id/return', async (req, res) => {
    try {
        const today = new Date().toLocaleDateString();
        
        const result = await runCommand(
            'UPDATE hard_disks SET status = ?, assigned_to = NULL, date_returned = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            ['Available', today, req.params.id]
        );
        
        if (result.changes > 0) {
            // Log return in history
            await runCommand(
                'INSERT INTO assignment_history (disk_id, team_member_id, action, date) VALUES (?, ?, ?, ?)',
                [req.params.id, 'System', 'Returned', today]
            );
            
            const updatedHardDisk = await runSingleQuery('SELECT * FROM hard_disks WHERE id = ?', [req.params.id]);
            res.json(updatedHardDisk);
        } else {
            res.status(404).json({ error: 'Hard disk not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get assignment history for a hard disk
router.get('/:id/history', async (req, res) => {
    try {
        const history = await runQuery(`
            SELECT ah.*, tm.name as team_member_name 
            FROM assignment_history ah 
            LEFT JOIN team_members tm ON ah.team_member_id = tm.id 
            WHERE ah.disk_id = ? 
            ORDER BY ah.created_at DESC
        `, [req.params.id]);
        
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
