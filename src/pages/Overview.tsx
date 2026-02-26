import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Button } from '../components/UI';
import { ResumeUpload } from '../components/ResumeUpload';
import { BrainCircuit, FileSearch, TrendingUp, Award, Clock } from 'lucide-react';
import { calculateATSScore, analyzeSkillGap } from '../utils/aiLogic';
import { cn } from '../utils/cn';
import { api } from '../utils/api';

export const Overview: React.FC = () => {
    const {
        resumeText,
        setResumeText,
        analysisResults,
        setAnalysisResults,
        setIsLoading,
        targetRole,
        setTargetRole,
        jobRoles
    } = useResume();

    const handleUpload = async (text: string) => {
        setResumeText(text);
        setIsLoading(true);

        // Simulate scanning and save to backend
        setTimeout(async () => {
            const role = jobRoles.find(r => r.id === targetRole) || jobRoles[0];
            const ats = calculateATSScore(text);
            const skills = analyzeSkillGap(text, role);
            const results = { ...ats, ...skills };

            setAnalysisResults(results);

            try {
                await api.saveScan({
                    date: new Date().toISOString(),
                    roleId: targetRole,
                    resumeText: text,
                    results: results as any // Casting for now to match Omit<Scan, 'id'>
                });
            } catch (error) {
                console.error('Failed to save scan:', error);
            }

            setIsLoading(false);
        }, 2000);
    };

    const stats = [
        { label: 'ATS Score', value: analysisResults?.atsScore || 0, icon: Award, color: 'text-primary-500', bg: 'bg-primary-900/20' },
        { label: 'Skill Match', value: `${analysisResults?.matchPercentage || 0}%`, icon: TrendingUp, color: 'text-orange-400', bg: 'bg-orange-900/20' },
        { label: 'Scans Left', value: '18/20', icon: Clock, color: 'text-slate-400', bg: 'bg-slate-800' },
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1 space-y-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Resume Dashboard</h1>
                            <p className="text-base text-slate-400 font-medium">Upload your CV and let our AI analyze your professional profile.</p>
                        </div>
                        <div className="w-full md:w-64">
                            <label className="block text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 ml-1">Target Role</label>
                            <select
                                value={targetRole}
                                onChange={(e) => setTargetRole(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 text-sm font-bold text-slate-200 shadow-sm focus:outline-none focus:ring-4 focus:ring-primary-900/50 focus:border-primary-500 transition-all cursor-pointer appearance-none"
                                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1.25rem center', backgroundSize: '1rem' }}
                            >
                                {jobRoles.map(role => (
                                    <option key={role.id} value={role.id}>{role.title}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {!resumeText ? (
                        <div className="py-12">
                            <ResumeUpload onUpload={handleUpload} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {stats.map((stat) => (
                                <Card key={stat.label} className="relative overflow-hidden group border-slate-800 bg-slate-900 shadow-2xl shadow-black/50">
                                    <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ease-out", stat.bg)} />
                                    <div className="flex flex-col relative z-10">
                                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-white/5", stat.bg)}>
                                            <stat.icon className={cn("w-6 h-6", stat.color)} />
                                        </div>
                                        <span className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</span>
                                        <span className="text-4xl font-black text-white tracking-tighter">{stat.value}</span>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                <div className="w-full lg:w-[400px] space-y-8">
                    <Card className="bg-slate-900 border-none text-white shadow-2xl shadow-indigo-900/20" title="IQ AI Insights">
                        <div className="space-y-8 mt-6">
                            <div className="flex gap-5">
                                <div className="shrink-0 w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 glass">
                                    <BrainCircuit className="w-6 h-6 text-primary-300" />
                                </div>
                                <div className="space-y-1.5">
                                    <h4 className="text-sm font-black text-white tracking-wide">IMPACT ANALYSIS</h4>
                                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                                        Your resume highlights strong technical ownership. Consider quantifying results with more metrics (e.g., "Increased performance by X%").
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-5">
                                <div className="shrink-0 w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 glass">
                                    <FileSearch className="w-6 h-6 text-accent-300" />
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-sm font-black text-white tracking-wide">KEYWORDS IDENTIFIED</h4>
                                    <div className="flex flex-wrap gap-2.5 mt-2">
                                        <span className="px-3 py-1 rounded-lg bg-white/10 text-[10px] font-black tracking-widest border border-white/5">REACT</span>
                                        <span className="px-3 py-1 rounded-lg bg-white/10 text-[10px] font-black tracking-widest border border-white/5">TS</span>
                                        <span className="px-3 py-1 rounded-lg bg-white/10 text-[10px] font-black tracking-widest border border-white/5">AGILE</span>
                                    </div>
                                </div>
                            </div>
                            <Button variant="premium" className="w-full mt-6 h-12 text-sm">
                                UNLOCK FULL REPORT
                            </Button>
                        </div>
                    </Card>

                    {resumeText && (
                        <Card title="Quick Actions" className="shadow-2xl shadow-black/40 border-slate-800">
                            <div className="space-y-4">
                                <Button variant="ghost" className="w-full justify-start text-sm h-12 px-4 rounded-2xl transition-all font-bold group" onClick={() => { }}>
                                    <FileSearch className="w-5 h-5 mr-4 text-primary-500 group-hover:scale-110 transition-transform" /> Re-scan Resume
                                </Button>
                                <Button variant="ghost" className="w-full justify-start text-sm h-12 px-4 rounded-2xl transition-all font-bold group" onClick={() => { }}>
                                    <Award className="w-5 h-5 mr-4 text-orange-400 group-hover:scale-110 transition-transform" /> Generate Certificate
                                </Button>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};
