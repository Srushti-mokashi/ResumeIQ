import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Badge, Button } from '../components/UI';
import { Target, CheckCircle2, XCircle, ArrowRight, BrainCircuit } from 'lucide-react';
import { analyzeSkillGap } from '../utils/aiLogic';
import { jobRoles } from '../data/mockData';

export const SkillScan: React.FC = () => {
    const { resumeText, targetRole, setTargetRole, analysisResults, setAnalysisResults, setIsLoading } = useResume();

    const handleRunAnalysis = () => {
        if (!resumeText) return;
        setIsLoading(true);
        setTimeout(() => {
            const results = analyzeSkillGap(resumeText, targetRole);
            setAnalysisResults({ ...analysisResults, ...results });
            setIsLoading(false);
        }, 1500);
    };

    const currentRole = jobRoles.find(r => r.id === targetRole);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Skill Gap Analysis</h3>
                    <p className="text-gray-500">Compare your skills against industry standards for your target role.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2.5 outline-none"
                    >
                        {jobRoles.map(role => (
                            <option key={role.id} value={role.id}>{role.title}</option>
                        ))}
                    </select>
                    <Button onClick={handleRunAnalysis} disabled={!resumeText}>
                        Run Analysis
                    </Button>
                </div>
            </div>

            {!analysisResults?.matchedSkills ? (
                <Card className="text-center py-20">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target className="w-8 h-8 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Ready to Scan</h4>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        {resumeText ? "Click 'Run Analysis' to see how you match up." : "Please upload a resume in the Overview section first."}
                    </p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Card className="lg:col-span-1" title="Match Summary">
                        <div className="flex flex-col items-center py-6">
                            <div className="relative w-40 h-40 flex items-center justify-center">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="80" cy="80" r="70"
                                        stroke="currentColor" strokeWidth="12"
                                        fill="transparent"
                                        className="text-gray-100"
                                    />
                                    <circle
                                        cx="80" cy="80" r="70"
                                        stroke="currentColor" strokeWidth="12"
                                        fill="transparent"
                                        strokeDasharray={440}
                                        strokeDashoffset={440 - (440 * (analysisResults.matchPercentage || 0)) / 100}
                                        className="text-primary-600 transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-bold text-gray-900">{analysisResults.matchPercentage}%</span>
                                    <span className="text-xs font-bold text-primary-600 uppercase tracking-widest mt-1">Match Score</span>
                                </div>
                            </div>
                            <div className="mt-10 w-full space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500">Target Role</span>
                                    <span className="font-semibold text-gray-900">{currentRole?.title}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500">Skills Analyzed</span>
                                    <span className="font-semibold text-gray-900">{currentRole?.requiredSkills.length}</span>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="lg:col-span-2" title="Detailed Skill Breakdown">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h5 className="text-sm font-bold text-accent-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-accent-600" /> Matched Skills
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                    {analysisResults.matchedSkills.map(skill => (
                                        <Badge key={skill} variant="success">{skill}</Badge>
                                    ))}
                                    {analysisResults.matchedSkills.length === 0 && <p className="text-sm text-gray-400 italic">No matches found yet.</p>}
                                </div>
                            </div>
                            <div>
                                <h5 className="text-sm font-bold text-amber-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <XCircle className="w-4 h-4 text-amber-600" /> Missing Skills
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                    {analysisResults.missingSkills?.map(skill => (
                                        <Badge key={skill} variant="warning">{skill}</Badge>
                                    ))}
                                    {analysisResults.missingSkills?.length === 0 && <p className="text-sm text-accent-600 font-medium italic">You have it all covered!</p>}
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 p-4 bg-primary-50 rounded-xl border border-primary-100">
                            <h5 className="text-sm font-bold text-primary-700 mb-2 flex items-center gap-2">
                                <BrainCircuit className="w-4 h-4" /> AI Recommendation
                            </h5>
                            <p className="text-sm text-primary-900 leading-relaxed">
                                Based on your profile, we recommend focusing on <strong>{analysisResults.missingSkills?.[0] || 'advanced architecture'}</strong>.
                                Adding these to your portfolio could increase your visibility to recruiters by up to 40%.
                            </p>
                            <button className="mt-4 text-sm font-bold text-primary-700 flex items-center gap-1 hover:underline">
                                View Learning Path <ArrowRight className="w-3 h-3" />
                            </button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};
