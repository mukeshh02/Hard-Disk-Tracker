// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// Hard Disk types
export interface HardDisk {
  id: string;
  name: string;
  company: string;
  storage: string;
  status: 'Available' | 'Assigned';
  assigned_to: string | null;
  date_assigned: string | null;
  date_returned: string | null;
  created_at: string;
  updated_at: string;
}

// Team Member types
export interface TeamMember {
  id: string;
  name: string;
  role: 'Manager' | 'User';
  created_at: string;
  updated_at: string;
}

// Assignment History types
export interface AssignmentHistory {
  id: number;
  disk_id: string;
  team_member_id: string;
  action: 'Assigned' | 'Returned';
  date: string;
  created_at: string;
  team_member_name?: string;
  disk_name?: string;
}

// Legacy types for backward compatibility (can be removed later)
export interface LegacyHardDisk {
  id: string;
  name: string;
  company: string;
  storage: string;
  status: 'Available' | 'Assigned';
  assignedTo: string;
  dateAssigned: string | null;
  dateReturned: string | null;
}

export interface LegacyUser {
  id: string;
  name: string;
  role: 'Manager' | 'User';
}

// Modal props using new API types
export interface AssignModalProps {
  open: boolean;
  onClose: () => void;
  onAssign: (diskId: string, teamMember: string) => void;
  availableDisks: HardDisk[];
  teamMembers: TeamMember[];
}

export interface ReturnModalProps {
  open: boolean;
  onClose: () => void;
  onReturn: (diskId: string) => void;
  assignedDisks: HardDisk[];
  teamMembers: TeamMember[];
}

export interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  onAddHardDisk: (hardDisk: { name: string; company: string; storage: string }) => void;
  onAddTeamMember: (teamMember: { name: string; role: 'Manager' | 'User' }) => void;
  onUpdateHardDisk: (diskId: string, updatedData: { name: string; company: string; storage: string }) => void;
  onUpdateTeamMember: (memberId: string, updatedData: { name: string; role: 'Manager' | 'User' }) => void;
  onDeleteHardDisk: (diskId: string) => void;
  onDeleteTeamMember: (memberId: string) => void;
  hardDisks: HardDisk[];
  teamMembers: TeamMember[];
}
