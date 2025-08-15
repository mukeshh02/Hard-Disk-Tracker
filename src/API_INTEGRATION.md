# API Integration Guide

This document explains how the React frontend is now connected to the Express.js backend API instead of using localStorage.

## 🚀 What Changed

### Before (localStorage)
- Data stored in browser's localStorage
- No persistence across devices
- No real-time updates
- Limited data validation

### After (API + SQLite)
- Data stored in SQLite database
- Persistent across all devices
- Real-time updates
- Full data validation and error handling

## 📁 New Files Structure

```
src/
├── services/
│   └── api.ts              # API service for all backend communication
├── config/
│   ├── api.ts              # API configuration
│   └── env.example.ts      # Environment configuration template
├── components/
│   └── ConnectionStatus.tsx # Shows backend connection status
└── types/
    └── index.ts            # Updated types for API structure
```

## 🔧 API Service Usage

### Basic Usage
```typescript
import { apiService } from './services/api';

// Get all hard disks
const response = await apiService.getHardDisks();
if (response.data) {
  setHardDisks(response.data);
} else if (response.error) {
  console.error('Error:', response.error);
}

// Create a new hard disk
const newDisk = await apiService.createHardDisk({
  name: 'New Disk',
  company: 'Company Name',
  storage: '1TB SSD'
});
```

### Error Handling
```typescript
try {
  const response = await apiService.getHardDisks();
  if (response.error) {
    // Handle API error
    showError(response.error);
  } else if (response.data) {
    // Handle success
    setData(response.data);
  }
} catch (error) {
  // Handle network/other errors
  showError('Network error occurred');
}
```

## 🌐 API Endpoints

The frontend now communicates with these backend endpoints:

### Hard Disks
- `GET /api/hard-disks` - Get all hard disks
- `POST /api/hard-disks` - Create new hard disk
- `PUT /api/hard-disks/:id` - Update hard disk
- `DELETE /api/hard-disks/:id` - Delete hard disk
- `PATCH /api/hard-disks/:id/assign` - Assign hard disk
- `PATCH /api/hard-disks/:id/return` - Return hard disk

### Team Members
- `GET /api/team-members` - Get all team members
- `POST /api/team-members` - Create new team member
- `PUT /api/team-members/:id` - Update team member
- `DELETE /api/team-members/:id` - Delete team member

## 🔄 Data Flow

1. **Component Action** (e.g., user clicks "Add Hard Disk")
2. **API Call** (e.g., `apiService.createHardDisk()`)
3. **Backend Processing** (SQLite database operations)
4. **Response** (success/error with data)
5. **State Update** (update React state with new data)
6. **UI Update** (component re-renders with new data)

## ⚙️ Configuration

### Development
```typescript
// src/config/api.ts
export const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  // ... other config
};
```

### Production
```typescript
// Set environment variable
REACT_APP_API_URL=https://your-production-api.com/api
```

## 🔍 Connection Status

The `ConnectionStatus` component shows:
- 🟢 **Connected** - Backend is reachable
- 🔴 **Disconnected** - Backend is not reachable
- 🟡 **Checking** - Checking connection status

## 🚨 Error Handling

### Network Errors
- Connection timeout
- Server unavailable
- CORS issues

### API Errors
- Validation errors
- Database errors
- Authentication errors

### User Feedback
- Success messages
- Error messages
- Loading states

## 📱 State Management

### Local State
- Component-level state for UI
- Form data
- Loading states

### Global State
- Hard disk inventory
- Team member list
- Application settings

## 🔄 Data Synchronization

### Real-time Updates
- Changes immediately reflect in UI
- No page refresh needed
- Optimistic updates for better UX

### Error Recovery
- Automatic retry on failure
- Fallback to previous state
- User notification of errors

## 🧪 Testing

### API Testing
```typescript
// Test API responses
const response = await apiService.getHardDisks();
expect(response.data).toBeDefined();
expect(Array.isArray(response.data)).toBe(true);
```

### Component Testing
```typescript
// Mock API service
jest.mock('./services/api');
const mockApiService = apiService as jest.Mocked<typeof apiService>;
```

## 🚀 Deployment

### Frontend
- Build with `npm run build`
- Deploy to Vercel, Netlify, etc.
- Set `REACT_APP_API_URL` environment variable

### Backend
- Deploy Express.js server
- Ensure CORS is configured for frontend domain
- Set up environment variables

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check backend CORS configuration
   - Verify frontend URL is allowed

2. **Connection Refused**
   - Ensure backend is running
   - Check port configuration
   - Verify firewall settings

3. **Data Not Loading**
   - Check browser console for errors
   - Verify API endpoints are correct
   - Check backend logs

### Debug Steps

1. Check browser console for errors
2. Verify backend is running on correct port
3. Test API endpoints directly (e.g., with Postman)
4. Check network tab for failed requests
5. Verify CORS configuration

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/)
- [React Hooks Documentation](https://reactjs.org/docs/hooks-intro.html)
- [Material-UI Documentation](https://mui.com/)
