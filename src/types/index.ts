export interface Skill {
    name: string;
    category: 'Technical' | 'Soft' | 'Tool';
}

export interface JobRole {
    id: string;
    title: string;
    requiredSkills: Skill[];
    description: string;
}

export interface ATSRule {
    id: string;
    category: string;
    description: string;
    weight: number;
}

export interface AnalysisResult {
    matchPercentage: number;
    matchedSkills: string[];
    missingSkills: string[];
    atsScore: number;
    atsBreakdown: {
        ruleId: string;
        score: number;
        feedback: string;
    }[];
    jobMatch: {
        score: number;
        missingKeywords: string[];
        recommendations: string[];
    };
}

export interface Scan {
    id: string;
    date: string;
    roleId: string;
    resumeText: string;
    results: AnalysisResult;
}

export interface UserProfile {
    name: string;
    recentScore: number;
    scansCount: number;
}
