import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Badge, Button } from '../components/UI';
import { Target, CheckCircle2, XCircle, ArrowRight, BrainCircuit } from 'lucide-react';
import { analyzeSkillGap } from '../utils/aiLogic';

export const SkillScan: React.FC = () => {
    const { resumeText, targetRole, setTargetRole, analysisResults, setAnalysisResults, setIsLoading, jobRoles } = useResume();

    const handleRunAnalysis = () => {
        if (!resumeText) return;
        setIsLoading(true);
        setTimeout(() => {
            const role = jobRoles.find(r => r.id === targetRole) || jobRoles[0];
            const results = analyzeSkillGap(resumeText, role);
            setAnalysisResults({ ...analysisResults, ...results });
            setIsLoading(false);
        }, 1500);
    };

    const currentRole = jobRoles.find(r => r.id === targetRole);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
                <div className="flex-1">
                    <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Skill Gap Analysis</h1>
                    <p className="text-base text-slate-400 font-medium">Compare your skills against industry standards for your target role.</p>
                </div>
                <div className="flex items-center gap-4 bg-slate-900 p-2 rounded-2xl shadow-sm border border-slate-800">
                    <select
                        value={targetRole}
                        onChange={(e) => setTargetRole(e.target.value)}
                        className="bg-transparent text-white text-sm font-bold rounded-xl block px-4 py-2 outline-none cursor-pointer"
                    >
                        {jobRoles.map(role => (
                            <option key={role.id} value={role.id}>{role.title}</option>
                        ))}
                    </select>
                    <Button onClick={handleRunAnalysis} disabled={!resumeText} variant="premium">
                        Run Analysis
                    </Button>
                </div>
            </div>

            {!analysisResults?.matchedSkills ? (
                <Card className="text-center py-24 flex flex-col items-center justify-center border-dashed border-2 border-slate-800 bg-slate-900/50">
                    <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-700">
                        <Target className="w-10 h-10 text-slate-600" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">Ready to Scan</h3>
                    <p className="text-slate-400 max-w-sm mx-auto font-medium">
                        {resumeText ? "Click 'Run Analysis' to see how you match up." : "Please upload a resume in the Overview section first."}
                    </p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <Card className="lg:col-span-1 shadow-xl shadow-slate-200/50 border-none" title="Match Summary">
                        <div className="flex flex-col items-center py-8">
                            <div className="relative w-48 h-48 flex items-center justify-center">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="96" cy="96" r="84"
                                        stroke="currentColor" strokeWidth="16"
                                        fill="transparent"
                                        className="text-slate-800"
                                    />
                                    <circle
                                        cx="96" cy="96" r="84"
                                        stroke="currentColor" strokeWidth="16"
                                        fill="transparent"
                                        strokeDasharray={528}
                                        strokeDashoffset={528 - (528 * (analysisResults.matchPercentage || 0)) / 100}
                                        className="text-primary-500 transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-5xl font-black text-white tracking-tighter">{analysisResults.matchPercentage}%</span>
                                    <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.2em] mt-2">Match Score</span>
                                </div>
                            </div>
                            <div className="mt-12 w-full space-y-4 px-4">
                                <div className="flex items-center justify-between text-sm py-3 border-b border-slate-800">
                                    <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px]">Target Role</span>
                                    <span className="font-black text-white">{currentRole?.title}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-3">
                                    <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px]">Skills Analyzed</span>
                                    <Badge variant="info" className="font-black">{currentRole?.requiredSkills.length}</Badge>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="lg:col-span-2 shadow-2xl shadow-black/50 border-slate-800" title="Detailed Skill Breakdown">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <h5 className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.2em] flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-xl bg-emerald-900/20 flex items-center justify-center">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                    </div>
                                    Matched Skills
                                </h5>
                                <div className="flex flex-wrap gap-2.5">
                                    {analysisResults.matchedSkills.map(skill => (
                                        <Badge key={skill} variant="success" className="px-4 py-1.5">{skill}</Badge>
                                    ))}
                                    {analysisResults.matchedSkills.length === 0 && <p className="text-sm text-slate-500 font-bold italic">No matches found yet.</p>}
                                </div>
                            </div>
                            <div className="space-y-6">
                                <h5 className="text-[11px] font-black text-orange-500 uppercase tracking-[0.2em] flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-xl bg-orange-900/20 flex items-center justify-center">
                                        <XCircle className="w-5 h-5 text-orange-500" />
                                    </div>
                                    Missing Skills
                                </h5>
                                <div className="flex flex-wrap gap-2.5">
                                    {analysisResults.missingSkills?.map(skill => (
                                        <Badge key={skill} variant="warning" className="px-4 py-1.5">{skill}</Badge>
                                    ))}
                                    {analysisResults.missingSkills?.length === 0 && <p className="text-sm text-emerald-500 font-black italic">You have it all covered!</p>}
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-8 bg-slate-900 rounded-3xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative z-10 space-y-4">
                                <h5 className="text-sm font-black text-primary-400 flex items-center gap-3 tracking-widest uppercase">
                                    <BrainCircuit className="w-5 h-5" /> AI RECOMMENDATION
                                </h5>
                                <p className="text-base text-slate-300 leading-relaxed font-medium">
                                    Based on your profile, we recommend focusing on <strong className="text-white">{analysisResults.missingSkills?.[0] || 'advanced architecture'}</strong>.
                                    Adding these to your portfolio could increase your visibility to recruiters by up to 40%.
                                </p>
                                <button className="mt-6 text-sm font-black text-white flex items-center gap-2 hover:gap-3 transition-all">
                                    VIEW LEARNING PATH <ArrowRight className="w-4 h-4 text-primary-400" />
                                </button>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};
