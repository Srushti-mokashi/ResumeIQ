import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { AnalysisResult, JobRole } from '../types';
import { api } from '../utils/api';

interface ResumeContextType {
    resumeText: string;
    setResumeText: (text: string) => void;
    analysisResults: Partial<AnalysisResult> | null;
    setAnalysisResults: (results: Partial<AnalysisResult>) => void;
    targetRole: string;
    setTargetRole: (role: string) => void;
    jobRoles: JobRole[];
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [resumeText, setResumeText] = useState('');
    const [analysisResults, setAnalysisResults] = useState<Partial<AnalysisResult> | null>(null);
    const [targetRole, setTargetRole] = useState('frontend-dev');
    const [jobRoles, setJobRoles] = useState<JobRole[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const roles = await api.getJobRoles();
                setJobRoles(roles);
            } catch (error) {
                console.error('Failed to fetch job roles:', error);
            }
        };
        fetchRoles();
    }, []);

    return (
        <ResumeContext.Provider value={{
            resumeText,
            setResumeText,
            analysisResults,
            setAnalysisResults,
            targetRole,
            setTargetRole,
            jobRoles,
            isLoading,
            setIsLoading
        }}>
            {children}
        </ResumeContext.Provider>
    );
};

export const useResume = () => {
    const context = useContext(ResumeContext);
    if (context === undefined) {
        throw new Error('useResume must be used within a ResumeProvider');
    }
    return context;
};
