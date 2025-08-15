# Hard-Disk-Tracker

## 🎯 **Professional Hard Disk Management System for Akash Camera Production**

A modern, responsive web application for managing hard disk inventory, assignments, and team member access with role-based permissions.

## ✨ **Features**

- **🔐 Role-Based Access Control**: Manager and User modes with password authentication
- **💾 Inventory Management**: Track hard disks with detailed information
- **👥 Team Management**: Manage team members and assignments
- **📊 Real-time Dashboard**: Beautiful statistics and search functionality
- **🎨 Modern UI/UX**: Orange theme (#f73b20) with Sequel Sans typography
- **📱 Responsive Design**: Works perfectly on all devices
- **🔍 Advanced Search**: Search across all fields and criteria
- **📈 Assignment Tracking**: Monitor disk assignments and returns
- **💾 Data Persistence**: SQLite backend with Express.js API

## 🚀 **Technology Stack**

- **Frontend**: React.js, TypeScript, Material-UI v7
- **Backend**: Node.js, Express.js, SQLite
- **Styling**: Custom Material-UI theme with Sequel Sans font
- **Database**: SQLite with automatic initialization
- **Authentication**: Password-based manager access (ACP@16009)

## 🎨 **Design Features**

- **Primary Color**: #f73b20 (Professional Orange)
- **Typography**: Sequel Sans font family
- **Gradients**: Beautiful orange gradients throughout
- **Cards**: Modern card-based layout with hover effects
- **Icons**: Material-UI icons for enhanced UX

## 📋 **Quick Start**

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mukeshh02/Hard-Disk-Tracker.git
   cd Hard-Disk-Tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd backend
   npm install
   cd ..
   ```

3. **Initialize database**
   ```bash
   cd backend
   npm run init-db
   cd ..
   ```

4. **Start development servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔑 **Manager Access**

- **Password**: `ACP@16009`
- **Features**: Full access to inventory, team management, and system settings

## 📱 **Usage**

1. **Dashboard**: View all hard disks and statistics
2. **Assign Disks**: Managers can assign available disks to team members
3. **Return Disks**: Track when disks are returned
4. **Settings**: Manage hard disk inventory and team members
5. **Search**: Find disks by ID, name, company, storage, or assigned person

## 🌐 **Deployment**

### Frontend (cPanel)
1. Build the project: `npm run build`
2. Upload `build/` folder contents to `public_html/`
3. Configure domain/subdomain

### Backend (VPS/Shared Hosting)
1. Upload `backend/` folder to your server
2. Install Node.js dependencies
3. Set up environment variables
4. Run with PM2 or similar process manager

## 📊 **API Endpoints**

- `GET /api/hard-disks` - Get all hard disks
- `POST /api/hard-disks` - Create new hard disk
- `PUT /api/hard-disks/:id` - Update hard disk
- `DELETE /api/hard-disks/:id` - Delete hard disk
- `PATCH /api/hard-disks/:id/assign` - Assign disk to team member
- `PATCH /api/hard-disks/:id/return` - Return disk

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 **License**

This project is proprietary software for Akash Camera Production.

## 📞 **Support**

For support and questions, contact the development team at Akash Camera Production.

---

**Built with ❤️ for Akash Camera Production**
