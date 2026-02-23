import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Button } from '../components/UI';
import { ResumeUpload } from '../components/ResumeUpload';
import { BrainCircuit, FileSearch, TrendingUp, Award, Clock } from 'lucide-react';
import { calculateATSScore, analyzeSkillGap } from '../utils/aiLogic';
import { cn } from '../utils/cn';

export const Overview: React.FC = () => {
    const { resumeText, setResumeText, analysisResults, setAnalysisResults, setIsLoading, targetRole } = useResume();

    const handleUpload = (text: string) => {
        setResumeText(text);
        setIsLoading(true);

        // Simulate initial scan
        setTimeout(() => {
            const ats = calculateATSScore(text);
            const skills = analyzeSkillGap(text, targetRole);
            setAnalysisResults({ ...ats, ...skills });
            setIsLoading(false);
        }, 2000);
    };

    const stats = [
        { label: 'ATS Score', value: analysisResults?.atsScore || 0, icon: Award, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Skill Match', value: `${analysisResults?.matchPercentage || 0}%`, icon: TrendingUp, color: 'text-accent-600', bg: 'bg-accent-50' },
        { label: 'Scans Left', value: '18/20', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col lg:flex-row gap-10">
                <div className="flex-1 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Dashboard</h1>
                        <p className="text-gray-500">Upload your curriculum vitae and let our AI analyze your professional profile.</p>
                    </div>

                    {!resumeText ? (
                        <div className="py-10">
                            <ResumeUpload onUpload={handleUpload} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {stats.map((stat) => (
                                <Card key={stat.label} className="relative overflow-hidden group">
                                    <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 group-hover:scale-110 transition-transform duration-300", stat.bg)} />
                                    <div className="flex flex-col">
                                        <stat.icon className={cn("w-6 h-6 mb-4", stat.color)} />
                                        <span className="text-sm font-medium text-gray-500 mb-1">{stat.label}</span>
                                        <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                <div className="w-full lg:w-96 space-y-6">
                    <Card className="bg-primary-900 border-none text-white" title="IQ AI Insights">
                        <div className="space-y-6 mt-4">
                            <div className="flex gap-4">
                                <div className="shrink-0 w-8 h-8 rounded-lg bg-primary-700 flex items-center justify-center">
                                    <BrainCircuit className="w-5 h-5 text-primary-200" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-primary-100 mb-1">Impact Analysis</h4>
                                    <p className="text-xs text-primary-300 leading-relaxed">
                                        Your resume highlights strong technical ownership. Consider quantifying results with more metrics (e.g., "Increased performance by X%").
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="shrink-0 w-8 h-8 rounded-lg bg-primary-700 flex items-center justify-center">
                                    <FileSearch className="w-5 h-5 text-primary-200" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-primary-100 mb-1">Keywords Identified</h4>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        <span className="px-2 py-0.5 rounded bg-primary-800 text-[10px] font-bold">REACT</span>
                                        <span className="px-2 py-0.5 rounded bg-primary-800 text-[10px] font-bold">TS</span>
                                        <span className="px-2 py-0.5 rounded bg-primary-800 text-[10px] font-bold">AGILE</span>
                                    </div>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full border-primary-700 text-primary-100 hover:bg-primary-800 mt-4 h-10 text-sm">
                                Unlock Full Report
                            </Button>
                        </div>
                    </Card>

                    {resumeText && (
                        <Card title="Quick Actions">
                            <div className="space-y-3">
                                <Button variant="ghost" className="w-full justify-start text-sm h-11" onClick={() => { }}>
                                    <FileSearch className="w-4 h-4 mr-3 text-primary-600" /> Re-scan Resume
                                </Button>
                                <Button variant="ghost" className="w-full justify-start text-sm h-11" onClick={() => { }}>
                                    <Award className="w-4 h-4 mr-3 text-accent-600" /> Generate Certificate
                                </Button>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};
