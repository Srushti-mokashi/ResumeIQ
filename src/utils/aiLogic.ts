import type { AnalysisResult, JobRole } from '../types';
import { jobRoles } from '../data/mockData';

/**
 * Simulates AI-driven skill extraction and gap analysis
 */
export const analyzeSkillGap = (resumeText: string, targetRoleId: string): Partial<AnalysisResult> => {
    const role = jobRoles.find(r => r.id === targetRoleId) || jobRoles[0];
    const resumeLower = resumeText.toLowerCase();

    const matchedSkills: string[] = [];
    const missingSkills: string[] = [];

    role.requiredSkills.forEach(skill => {
        if (resumeLower.includes(skill.name.toLowerCase())) {
            matchedSkills.push(skill.name);
        } else {
            missingSkills.push(skill.name);
        }
    });

    const matchPercentage = Math.round((matchedSkills.length / role.requiredSkills.length) * 100);

    return {
        matchedSkills,
        missingSkills,
        matchPercentage
    };
};

/**
 * Simulates ATS scoring logic
 */
export const calculateATSScore = (resumeText: string): Partial<AnalysisResult> => {
    // Simple scoring logic based on text length, presence of key headers
    const resumeLower = resumeText.toLowerCase();
    const sections = ['education', 'experience', 'skills', 'projects', 'contact'];
    let foundSections = 0;

    sections.forEach(s => {
        if (resumeLower.includes(s)) foundSections++;
    });

    const sectionScore = (foundSections / sections.length) * 100;

    // Random score for demo purposes, influenced by "found sections"
    const atsScore = Math.min(100, Math.round(sectionScore * 0.7 + Math.random() * 30));

    const atsBreakdown = [
        {
            ruleId: 'section-check',
            score: sectionScore,
            feedback: foundSections === sections.length ? 'All essential sections found.' : `Missing ${sections.length - foundSections} essential sections.`
        },
        {
            ruleId: 'action-verbs',
            score: 75 + Math.random() * 20,
            feedback: 'Strong use of action verbs identified in work history.'
        },
        {
            ruleId: 'formatting',
            score: 90,
            feedback: 'Clean text structure. No complex formatting issues detected.'
        }
    ];

    return {
        atsScore,
        atsBreakdown
    };
};

/**
 * Simulates Job Match comparison
 */
export const matchJobDescription = (resumeText: string, jobDescription: string): Partial<AnalysisResult> => {
    const jdKeywords = ['expert', 'driven', 'scalable', 'leadership', 'agile', 'delivery', 'architecture'];
    const resumeLower = resumeText.toLowerCase();
    const jdLower = jobDescription.toLowerCase();

    const matched = jdKeywords.filter(k => resumeLower.includes(k) && jdLower.includes(k));
    const missing = jdKeywords.filter(k => !resumeLower.includes(k) && jdLower.includes(k));

    const jobMatchScore = Math.round((matched.length / jdKeywords.length) * 80 + 20);

    return {
        jobMatch: {
            score: jobMatchScore,
            missingKeywords: missing,
            recommendations: missing.map(k => `Incorporate "${k}" to improve semantic relevance.`)
        }
    };
};
