# Hard Disk Tracker Backend API

A complete Express.js backend with SQLite database for the Hard Disk Tracking System.

## 🚀 Features

- **SQLite Database**: File-based database, no server setup required
- **RESTful API**: Complete CRUD operations for hard disks and team members
- **Assignment Tracking**: Track hard disk assignments and returns
- **History Logging**: Complete audit trail of all assignments
- **CORS Enabled**: Ready for frontend integration
- **Error Handling**: Comprehensive error handling and validation

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🛠️ Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

## 🌐 API Endpoints

### Health Check
- `GET /api/health` - Check if API is running

### Hard Disks
- `GET /api/hard-disks` - Get all hard disks
- `GET /api/hard-disks/:id` - Get single hard disk
- `POST /api/hard-disks` - Create new hard disk
- `PUT /api/hard-disks/:id` - Update hard disk
- `DELETE /api/hard-disks/:id` - Delete hard disk
- `PATCH /api/hard-disks/:id/assign` - Assign hard disk to team member
- `PATCH /api/hard-disks/:id/return` - Return hard disk
- `GET /api/hard-disks/:id/history` - Get assignment history

### Team Members
- `GET /api/team-members` - Get all team members
- `GET /api/team-members/:id` - Get single team member
- `POST /api/team-members` - Create new team member
- `PUT /api/team-members/:id` - Update team member
- `DELETE /api/team-members/:id` - Delete team member
- `GET /api/team-members/:id/assignments` - Get team member assignments
- `GET /api/team-members/:id/history` - Get team member history

## 📊 Database Schema

### Hard Disks Table
```sql
CREATE TABLE hard_disks (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    company TEXT NOT NULL,
    storage TEXT NOT NULL,
    status TEXT DEFAULT 'Available',
    assigned_to TEXT,
    date_assigned TEXT,
    date_returned TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Team Members Table
```sql
CREATE TABLE team_members (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'User',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Assignment History Table
```sql
CREATE TABLE assignment_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    disk_id TEXT NOT NULL,
    team_member_id TEXT NOT NULL,
    action TEXT NOT NULL,
    date TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🔧 Usage Examples

### Create a Hard Disk
```bash
curl -X POST http://localhost:5000/api/hard-disks \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Main Server Disk",
    "company": "Western Digital",
    "storage": "1TB SSD"
  }'
```

### Assign a Hard Disk
```bash
curl -X PATCH http://localhost:5000/api/hard-disks/HD001/assign \
  -H "Content-Type: application/json" \
  -d '{
    "teamMemberId": "1"
  }'
```

### Get All Hard Disks
```bash
curl http://localhost:5000/api/hard-disks
```

## 🗄️ Database Management

The SQLite database file (`hard_disk_tracker.db`) is automatically created in the `database/` directory when you first run the server.

### Backup Database
```bash
cp database/hard_disk_tracker.db backup_hard_disk_tracker.db
```

### Reset Database
```bash
rm database/hard_disk_tracker.db
npm start
```

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Variables
Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=production
```

## 📝 API Documentation

Visit `http://localhost:5000/` for complete API documentation when the server is running.

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   # Change port in config.env or .env file
   PORT=5001
   ```

2. **Database connection error:**
   ```bash
   # Check if database directory exists
   ls -la database/
   ```

3. **CORS errors:**
   - CORS is enabled by default
   - If issues persist, check frontend URL configuration

## 📞 Support

For issues or questions, check the API documentation at `http://localhost:5000/` when the server is running.
