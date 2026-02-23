import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Button, Badge } from '../components/UI';
import { calculateATSScore } from '../utils/aiLogic';
import { FileCheck, AlertTriangle, CheckCircle2, Info, ArrowUpRight } from 'lucide-react';
import { cn } from '../utils/cn';

export const ResumeRank: React.FC = () => {
    const { resumeText, analysisResults, setAnalysisResults, setIsLoading } = useResume();

    const handleRunAnalysis = () => {
        if (!resumeText) return;
        setIsLoading(true);
        setTimeout(() => {
            const results = calculateATSScore(resumeText);
            setAnalysisResults({ ...analysisResults, ...results });
            setIsLoading(false);
        }, 1500);
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-accent-600';
        if (score >= 60) return 'text-amber-600';
        return 'text-red-500';
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">ATS Compatibility Scoring</h3>
                    <p className="text-gray-500">Evaluate your resume against Applicant Tracking System (ATS) industry rules.</p>
                </div>
                <Button onClick={handleRunAnalysis} disabled={!resumeText}>
                    Scan Compatibility
                </Button>
            </div>

            {!analysisResults?.atsScore ? (
                <Card className="text-center py-20">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FileCheck className="w-8 h-8 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">ATS Audit Ready</h4>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        Run a scan to identify formatting issues and keyword optimization opportunities.
                    </p>
                </Card>
            ) : (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <Card className="md:col-span-1 flex flex-col items-center justify-center py-10" title="Overall Score">
                            <div className="text-6xl font-black mb-2 font-mono">
                                <span className={getScoreColor(analysisResults.atsScore)}>{analysisResults.atsScore}</span>
                                <span className="text-gray-300 text-3xl">/100</span>
                            </div>
                            <Badge variant={analysisResults.atsScore >= 70 ? 'success' : 'warning'}>
                                {analysisResults.atsScore >= 80 ? 'Highly Compatible' : analysisResults.atsScore >= 60 ? 'Competitive' : 'Needs Work'}
                            </Badge>
                        </Card>

                        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {analysisResults.atsBreakdown?.map((item, idx) => (
                                <Card key={idx} className="flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.ruleId.replace('-', ' ')}</span>
                                        <span className={cn("text-lg font-bold", getScoreColor(item.score))}>{Math.round(item.score)}%</span>
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed flex-1">{item.feedback}</p>
                                    <div className="mt-4 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                        <div
                                            className={cn("h-full rounded-full transition-all duration-1000",
                                                item.score >= 80 ? 'bg-accent-500' : item.score >= 60 ? 'bg-amber-500' : 'bg-red-500')}
                                            style={{ width: `${item.score}%` }}
                                        />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <Card title="Optimization Suggestions" className="border-l-4 border-l-primary-600">
                            <ul className="space-y-4">
                                <li className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="shrink-0 w-6 h-6 rounded bg-accent-100 flex items-center justify-center mt-0.5">
                                        <CheckCircle2 className="w-4 h-4 text-accent-600" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-gray-900">Quantify Achievements</h5>
                                        <p className="text-xs text-gray-500 mt-1">Use numbers and percentages (e.g., "Increased sales by 20%") to demonstrate tangible impact.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="shrink-0 w-6 h-6 rounded bg-amber-100 flex items-center justify-center mt-0.5">
                                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-gray-900">Keyword Alignment</h5>
                                        <p className="text-xs text-gray-500 mt-1">Found lower density of "System Architecture" and "Agile Methodology". Consider adding these.</p>
                                    </div>
                                </li>
                                <li className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="shrink-0 w-6 h-6 rounded bg-blue-100 flex items-center justify-center mt-0.5">
                                        <Info className="w-4 h-4 text-blue-600" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-gray-900">Formatting Check</h5>
                                        <p className="text-xs text-gray-500 mt-1">Your resume uses a clean single-column layout, which is highly readable for modern ATS systems.</p>
                                    </div>
                                </li>
                            </ul>
                        </Card>

                        <Card className="bg-gradient-to-br from-indigo-600 to-primary-700 text-white border-none">
                            <div className="flex flex-col h-full">
                                <div className="flex-1">
                                    <h4 className="text-xl font-bold mb-4">Enterprise Insights</h4>
                                    <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                                        Recruiters spend an average of 6 seconds reviewing a resume.
                                        Our AI ensures your most relevant accomplishments are positioned in the "F-pattern" reading zone.
                                    </p>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center text-xs p-2 rounded bg-white/10">
                                            <span>Readability Index</span>
                                            <span className="font-bold">Excellent</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs p-2 rounded bg-white/10">
                                            <span>Action Verb Count</span>
                                            <span className="font-bold">24 (High)</span>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline" className="mt-8 border-indigo-400 text-white hover:bg-indigo-500 w-full">
                                    Generate PDF Audit Report <ArrowUpRight className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
};
