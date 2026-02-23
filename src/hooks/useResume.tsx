import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { AnalysisResult } from '../types';

interface ResumeContextType {
    resumeText: string;
    setResumeText: (text: string) => void;
    analysisResults: Partial<AnalysisResult> | null;
    setAnalysisResults: (results: Partial<AnalysisResult>) => void;
    targetRole: string;
    setTargetRole: (role: string) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [resumeText, setResumeText] = useState('');
    const [analysisResults, setAnalysisResults] = useState<Partial<AnalysisResult> | null>(null);
    const [targetRole, setTargetRole] = useState('frontend-dev');
    const [isLoading, setIsLoading] = useState(false);

    return (
        <ResumeContext.Provider value={{
            resumeText,
            setResumeText,
            analysisResults,
            setAnalysisResults,
            targetRole,
            setTargetRole,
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
