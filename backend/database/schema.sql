-- Hard Disks Table
CREATE TABLE IF NOT EXISTS hard_disks (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    company TEXT NOT NULL,
    storage TEXT NOT NULL,
    status TEXT DEFAULT 'Available' CHECK (status IN ('Available', 'Assigned')),
    assigned_to TEXT,
    date_assigned TEXT,
    date_returned TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Team Members Table
CREATE TABLE IF NOT EXISTS team_members (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'User' CHECK (role IN ('Manager', 'User')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Assignments History Table (for tracking)
CREATE TABLE IF NOT EXISTS assignment_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    disk_id TEXT NOT NULL,
    team_member_id TEXT NOT NULL,
    action TEXT NOT NULL CHECK (action IN ('Assigned', 'Returned')),
    date TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (disk_id) REFERENCES hard_disks (id),
    FOREIGN KEY (team_member_id) REFERENCES team_members (id)
);

-- Insert sample data
INSERT OR IGNORE INTO hard_disks (id, name, company, storage, status) VALUES
('HD001', 'Main Server Disk', 'Western Digital', '1TB SSD', 'Available'),
('HD002', 'Backup Storage', 'Seagate', '2TB HDD', 'Available'),
('HD003', 'Development Drive', 'Samsung', '500GB SSD', 'Available'),
('HD004', 'Archive Disk', 'Toshiba', '4TB HDD', 'Available'),
('HD005', 'Test Environment', 'Kingston', '250GB SSD', 'Available');

INSERT OR IGNORE INTO team_members (id, name, role) VALUES
('1', 'John Smith', 'Manager'),
('2', 'Jane Doe', 'User'),
('3', 'Mike Johnson', 'User'),
('4', 'Sarah Wilson', 'Manager'),
('5', 'David Brown', 'User');
