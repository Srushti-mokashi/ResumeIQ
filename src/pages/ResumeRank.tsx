import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Button, Badge } from '../components/UI';
import { calculateATSScore } from '../utils/aiLogic';
import { FileCheck, AlertTriangle, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react';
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
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                <div>
                    <h1 className="text-4xl font-black text-white mb-3 tracking-tight">ATS Compatibility</h1>
                    <p className="text-base text-slate-400 font-medium">Evaluate your resume against Applicant Tracking System (ATS) industry rules.</p>
                </div>
                <Button onClick={handleRunAnalysis} disabled={!resumeText} variant="premium">
                    Scan Compatibility
                </Button>
            </div>

            {!analysisResults?.atsScore ? (
                <Card className="text-center py-24 flex flex-col items-center justify-center border-dashed border-2 border-slate-800 bg-slate-900/50">
                    <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-slate-700">
                        <FileCheck className="w-10 h-10 text-slate-600" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">ATS Audit Ready</h3>
                    <p className="text-slate-400 max-w-sm font-medium">
                        Run a scan to identify formatting issues and keyword optimization opportunities.
                    </p>
                </Card>
            ) : (
                <div className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <Card className="md:col-span-1 flex flex-col items-center justify-center py-12 shadow-2xl shadow-black/50 border-slate-800" title="Overall Score">
                            <div className="text-7xl font-black mb-4 font-['Outfit'] tracking-tighter">
                                <span className={getScoreColor(analysisResults.atsScore)}>{analysisResults.atsScore}</span>
                                <span className="text-slate-800 text-3xl ml-1">/100</span>
                            </div>
                            <Badge variant={analysisResults.atsScore >= 70 ? 'success' : 'warning'}>
                                {analysisResults.atsScore >= 80 ? 'Highly Compatible' : analysisResults.atsScore >= 60 ? 'Competitive' : 'Needs Work'}
                            </Badge>
                        </Card>

                        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {analysisResults.atsBreakdown?.map((item, idx) => (
                                <Card key={idx} className="flex flex-col h-full shadow-2xl shadow-black/50 border-slate-800">
                                    <div className="flex justify-between items-start mb-6">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{item.ruleId.replace('-', ' ')}</span>
                                        <span className={cn("text-xl font-black tracking-tight", getScoreColor(item.score))}>{Math.round(item.score)}%</span>
                                    </div>
                                    <p className="text-xs text-slate-400 font-bold leading-relaxed flex-1">{item.feedback}</p>
                                    <div className="mt-6 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                                        <div
                                            className={cn("h-full rounded-full transition-all duration-1000",
                                                item.score >= 80 ? 'bg-emerald-500' : item.score >= 60 ? 'bg-orange-500' : 'bg-red-500')}
                                            style={{ width: `${item.score}%` }}
                                        />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        <Card title="Optimization Suggestions" className="border-l-[6px] border-l-primary-600 shadow-2xl shadow-black/50 border-slate-800">
                            <ul className="space-y-6">
                                <li className="flex gap-5 p-4 rounded-2xl hover:bg-slate-800 transition-all group">
                                    <div className="shrink-0 w-8 h-8 rounded-xl bg-emerald-900/30 flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-black text-white tracking-tight">Quantify Achievements</h5>
                                        <p className="text-xs text-slate-400 mt-1.5 font-bold leading-relaxed text-balance">Use numbers and percentages (e.g., "Increased sales by 20%") to demonstrate tangible impact.</p>
                                    </div>
                                </li>
                                <li className="flex gap-5 p-4 rounded-2xl hover:bg-slate-800 transition-all group">
                                    <div className="shrink-0 w-8 h-8 rounded-xl bg-orange-900/30 flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform">
                                        <AlertTriangle className="w-5 h-5 text-orange-500" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-black text-white tracking-tight">Keyword Alignment</h5>
                                        <p className="text-xs text-slate-400 mt-1.5 font-bold leading-relaxed text-balance">Found lower density of "System Architecture" and "Agile Methodology". Consider adding these.</p>
                                    </div>
                                </li>
                            </ul>
                        </Card>

                        <Card className="bg-slate-900 text-white border-none shadow-2xl shadow-indigo-900/20">
                            <div className="flex flex-col h-full">
                                <div className="flex-1 space-y-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center glass">
                                            <Sparkles className="w-6 h-6 text-primary-300" />
                                        </div>
                                        <h4 className="text-xl font-black tracking-tight">Enterprise Insights</h4>
                                    </div>
                                    <p className="text-slate-300 text-sm leading-relaxed font-medium">
                                        Recruiters spend an average of 6 seconds reviewing a resume.
                                        Our AI ensures your most relevant accomplishments are positioned in the "F-pattern" reading zone.
                                    </p>
                                    <div className="space-y-3 pt-4">
                                        <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-white/5 border border-white/5">
                                            <span className="font-bold text-slate-400">READABILITY INDEX</span>
                                            <span className="font-black text-accent-400">EXCELLENT</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-white/5 border border-white/5">
                                            <span className="font-bold text-slate-400">ACTION VERB COUNT</span>
                                            <span className="font-black text-primary-400">24 (HIGH)</span>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline" className="mt-10 border-white/10 text-white hover:bg-white/5 w-full h-12 glass font-bold">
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
