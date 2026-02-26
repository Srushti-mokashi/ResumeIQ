import React, { useState } from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Button, Badge } from '../components/UI';
import { matchJobDescription } from '../utils/aiLogic';
import { Search, Sparkles, Plus, AlertCircle } from 'lucide-react';

export const JobMatch: React.FC = () => {
    const { resumeText, analysisResults, setAnalysisResults, setIsLoading } = useResume();
    const [jobDescription, setJobDescription] = useState('');

    const handleRunMatch = () => {
        if (!resumeText || !jobDescription) return;
        setIsLoading(true);
        setTimeout(() => {
            const results = matchJobDescription(resumeText, jobDescription);
            setAnalysisResults({ ...analysisResults, ...results });
            setIsLoading(false);
        }, 1800);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h3 className="text-2xl font-bold text-white mb-2">Job Description Matcher</h3>
                <p className="text-slate-400">Paste a job description to see how well your resume matches the specific requirements.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <Card className="flex-1" title="Target Job Description">
                        <textarea
                            className="w-full h-80 p-4 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-primary-900/50 focus:border-primary-500 outline-none text-sm leading-relaxed resize-none text-slate-200"
                            placeholder="Paste the job description here (Role, Responsibilities, Requirements)..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                        />
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-xs text-slate-500 font-medium">Character Count: {jobDescription.length}</span>
                            <Button
                                onClick={handleRunMatch}
                                disabled={!resumeText || !jobDescription}
                                className="gap-2"
                            >
                                <Sparkles className="w-4 h-4" /> Compare Now
                            </Button>
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    {!analysisResults?.jobMatch ? (
                        <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-900 rounded-xl border border-dashed border-slate-800">
                            <Search className="w-12 h-12 text-slate-700 mb-4" />
                            <p className="text-slate-500 text-center text-sm max-w-xs font-medium">
                                Enter a job description and click 'Compare Now' to see semantic matching results.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <Card className="bg-primary-900/10 border-primary-500/20">
                                <div className="flex items-center gap-6">
                                    <div className="shrink-0 w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center border-4 border-primary-500">
                                        <span className="text-3xl font-black text-primary-500">{analysisResults.jobMatch.score}%</span>
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white">Semantic Match Score</h4>
                                        <p className="text-sm text-slate-400 mt-1">Based on keyword overlap and contextual relevance.</p>
                                        <div className="mt-2 flex gap-2">
                                            <Badge variant={analysisResults.jobMatch.score > 75 ? 'success' : 'info'}>
                                                {analysisResults.jobMatch.score > 75 ? 'Great Match' : 'Potential Fit'}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            <Card title="Missing Keywords" subtitle="Add these to your resume to increase match score">
                                <div className="flex flex-wrap gap-2">
                                    {analysisResults.jobMatch.missingKeywords.map(keyword => (
                                        <Badge key={keyword} variant="error" className="py-1 px-3">
                                            <Plus className="w-3 h-3 inline mr-1" /> {keyword}
                                        </Badge>
                                    ))}
                                    {analysisResults.jobMatch.missingKeywords.length === 0 && (
                                        <p className="text-sm text-emerald-500 font-medium italic">Perfect keyword alignment!</p>
                                    )}
                                </div>
                            </Card>

                            <Card title="Strategic Recommendations">
                                <div className="space-y-4">
                                    {analysisResults.jobMatch.recommendations.map((rec, i) => (
                                        <div key={i} className="flex gap-3 text-sm text-slate-400 items-start font-medium leading-relaxed">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 shrink-0" />
                                            {rec}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-primary-500">
                                        <AlertCircle className="w-4 h-4" />
                                        <span className="text-xs font-bold uppercase tracking-wider">Expert Tip</span>
                                    </div>
                                    <span className="text-xs font-medium text-slate-500 italic">Tailor your summary section.</span>
                                </div>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
