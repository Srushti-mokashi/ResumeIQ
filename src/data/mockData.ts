import type { JobRole } from '../types';

export const jobRoles: JobRole[] = [
    {
        id: 'frontend-dev',
        title: 'Frontend Developer',
        description: 'Specializes in building user interfaces using modern web technologies.',
        requiredSkills: [
            { name: 'React', category: 'Technical' },
            { name: 'TypeScript', category: 'Technical' },
            { name: 'Tailwind CSS', category: 'Technical' },
            { name: 'JavaScript (ES6+)', category: 'Technical' },
            { name: 'HTML/CSS', category: 'Technical' },
            { name: 'State Management (Redux/Zustand)', category: 'Technical' },
            { name: 'Unit Testing (Jest/RTL)', category: 'Technical' },
            { name: 'Responsive Design', category: 'Tool' },
        ]
    },
    {
        id: 'backend-dev',
        title: 'Backend Developer',
        description: 'Focuses on server-side logic, databases, and API development.',
        requiredSkills: [
            { name: 'Node.js', category: 'Technical' },
            { name: 'Python', category: 'Technical' },
            { name: 'PostgreSQL/MongoDB', category: 'Technical' },
            { name: 'REST APIs/GraphQL', category: 'Technical' },
            { name: 'Docker', category: 'Tool' },
            { name: 'AWS/Cloud Services', category: 'Tool' },
            { name: 'System Design', category: 'Technical' },
            { name: 'Git', category: 'Tool' },
        ]
    },
    {
        id: 'data-analyst',
        title: 'Data Analyst',
        description: 'Interprets data and turns it into information which can offer ways to improve a business.',
        requiredSkills: [
            { name: 'SQL', category: 'Technical' },
            { name: 'Python/R', category: 'Technical' },
            { name: 'Tableau/Power BI', category: 'Tool' },
            { name: 'Statistics', category: 'Technical' },
            { name: 'Excel (VLOOKUP/Pivot)', category: 'Tool' },
            { name: 'Data Visualization', category: 'Technical' },
            { name: 'Communication', category: 'Soft' },
            { name: 'Critical Thinking', category: 'Soft' },
        ]
    }
];

export const atsRules = [
    {
        id: 'section-check',
        category: 'Structure',
        description: 'Presence of Work Experience, Education, and Skills sections',
        weight: 25
    },
    {
        id: 'action-verbs',
        category: 'Content',
        description: 'Use of strong action verbs (e.g., Developed, Managed, Spearheaded)',
        weight: 20
    },
    {
        id: 'keyword-density',
        category: 'Content',
        description: 'Alignment with target job keywords',
        weight: 30
    },
    {
        id: 'formatting',
        category: 'Format',
        description: 'Clean formatting, no tables or complex graphics that confuse ATS',
        weight: 15
    },
    {
        id: 'contact-info',
        category: 'Basic',
        description: 'Clear contact information (Email, Phone, LinkedIn)',
        weight: 10
    }
];
