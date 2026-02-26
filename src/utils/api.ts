import type { JobRole, ATSRule, Scan, UserProfile } from '../types';

const API_BASE_URL = 'http://localhost:3001';

export const api = {
    async getJobRoles(): Promise<JobRole[]> {
        const response = await fetch(`${API_BASE_URL}/jobRoles`);
        if (!response.ok) throw new Error('Failed to fetch job roles');
        return response.json();
    },

    async getATSRules(): Promise<ATSRule[]> {
        const response = await fetch(`${API_BASE_URL}/atsRules`);
        if (!response.ok) throw new Error('Failed to fetch ATS rules');
        return response.json();
    },

    async saveScan(scan: Omit<Scan, 'id'>): Promise<Scan> {
        const response = await fetch(`${API_BASE_URL}/scans`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(scan),
        });
        if (!response.ok) throw new Error('Failed to save scan');
        return response.json();
    },

    async getScanHistory(): Promise<Scan[]> {
        const response = await fetch(`${API_BASE_URL}/scans?_sort=date&_order=desc`);
        if (!response.ok) throw new Error('Failed to fetch scan history');
        return response.json();
    },

    async getUserProfile(): Promise<UserProfile> {
        const response = await fetch(`${API_BASE_URL}/userProfile`);
        if (!response.ok) throw new Error('Failed to fetch user profile');
        return response.json();
    },

    async updateUserProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
        const response = await fetch(`${API_BASE_URL}/userProfile`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profile),
        });
        if (!response.ok) throw new Error('Failed to update user profile');
        return response.json();
    }
};
