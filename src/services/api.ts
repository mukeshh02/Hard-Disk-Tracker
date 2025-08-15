import { CURRENT_API_URL } from '../config/api';
import { ApiResponse, HardDisk, TeamMember, AssignmentHistory } from '../types';

const API_BASE_URL = CURRENT_API_URL;

// API Service class
class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  // Hard Disk API methods
  async getHardDisks(): Promise<ApiResponse<HardDisk[]>> {
    return this.request<HardDisk[]>('/hard-disks');
  }

  async getHardDisk(id: string): Promise<ApiResponse<HardDisk>> {
    return this.request<HardDisk>(`/hard-disks/${id}`);
  }

  async createHardDisk(hardDisk: { name: string; company: string; storage: string }): Promise<ApiResponse<HardDisk>> {
    return this.request<HardDisk>('/hard-disks', {
      method: 'POST',
      body: JSON.stringify(hardDisk),
    });
  }

  async updateHardDisk(id: string, hardDisk: { name: string; company: string; storage: string }): Promise<ApiResponse<HardDisk>> {
    return this.request<HardDisk>(`/hard-disks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(hardDisk),
    });
  }

  async deleteHardDisk(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/hard-disks/${id}`, {
      method: 'DELETE',
    });
  }

  async assignHardDisk(id: string, teamMemberId: string): Promise<ApiResponse<HardDisk>> {
    return this.request<HardDisk>(`/hard-disks/${id}/assign`, {
      method: 'PATCH',
      body: JSON.stringify({ teamMemberId }),
    });
  }

  async returnHardDisk(id: string): Promise<ApiResponse<HardDisk>> {
    return this.request<HardDisk>(`/hard-disks/${id}/return`, {
      method: 'PATCH',
    });
  }

  async getHardDiskHistory(id: string): Promise<ApiResponse<AssignmentHistory[]>> {
    return this.request<AssignmentHistory[]>(`/hard-disks/${id}/history`);
  }

  // Team Member API methods
  async getTeamMembers(): Promise<ApiResponse<TeamMember[]>> {
    return this.request<TeamMember[]>('/team-members');
  }

  async getTeamMember(id: string): Promise<ApiResponse<TeamMember>> {
    return this.request<TeamMember>(`/team-members/${id}`);
  }

  async createTeamMember(teamMember: { name: string; role: 'Manager' | 'User' }): Promise<ApiResponse<TeamMember>> {
    return this.request<TeamMember>('/team-members', {
      method: 'POST',
      body: JSON.stringify(teamMember),
    });
  }

  async updateTeamMember(id: string, teamMember: { name: string; role: 'Manager' | 'User' }): Promise<ApiResponse<TeamMember>> {
    return this.request<TeamMember>(`/team-members/${id}`, {
      method: 'PUT',
      body: JSON.stringify(teamMember),
    });
  }

  async deleteTeamMember(id: string): Promise<ApiResponse<{ message: string }>> {
    return this.request<{ message: string }>(`/team-members/${id}`, {
      method: 'DELETE',
    });
  }

  async getTeamMemberAssignments(id: string): Promise<ApiResponse<HardDisk[]>> {
    return this.request<HardDisk[]>(`/team-members/${id}/assignments`);
  }

  async getTeamMemberHistory(id: string): Promise<ApiResponse<AssignmentHistory[]>> {
    return this.request<AssignmentHistory[]>(`/team-members/${id}/history`);
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; message: string; timestamp: string }>> {
    return this.request<{ status: string; message: string; timestamp: string }>('/health');
  }
}

// Export singleton instance
export const apiService = new ApiService();
