import React, { useEffect, useState } from 'react';
import { Card, Badge } from '../components/UI';
import { api } from '../utils/api';
import type { Scan } from '../types';
import { Calendar, Target, ChevronRight, History as HistoryIcon } from 'lucide-react';

export const History: React.FC = () => {
    const [scans, setScans] = useState<Scan[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await api.getScanHistory();
                setScans(history);
            } catch (error) {
                console.error('Failed to fetch history:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchHistory();
    }, []);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div>
                <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Scan History</h1>
                <p className="text-base text-slate-400 font-medium">Review your past resume analyses and track your progress over time.</p>
            </div>

            {scans.length === 0 ? (
                <Card className="py-24 flex flex-col items-center justify-center text-center border-dashed border-2 border-slate-800 bg-slate-900/50">
                    <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-slate-700">
                        <HistoryIcon className="w-10 h-10 text-slate-600" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">No history yet</h3>
                    <p className="text-slate-400 max-w-sm font-medium">Upload your first resume on the Overview page to start tracking your IQ scores.</p>
                </Card>
            ) : (
                <div className="grid gap-6">
                    {scans.map((scan) => (
                        <Card key={scan.id} className="hover:border-primary-500 transition-all cursor-pointer group shadow-2xl shadow-black/50 border-slate-800">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-8">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-slate-700 shadow-sm flex items-center justify-center text-primary-500 font-black text-2xl tracking-tighter">
                                        {scan.results.atsScore}
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-black text-white flex items-center gap-3">
                                            {scan.roleId.replace('-', ' ').toUpperCase()}
                                        </h3>
                                        <div className="flex items-center gap-6 text-sm font-bold text-slate-400 tracking-wide uppercase">
                                            <span className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-slate-300" />
                                                {new Date(scan.date).toLocaleDateString()}
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <Target className="w-4 h-4 text-slate-600" />
                                                <span className="text-primary-500">{scan.results.matchPercentage}% Skill Match</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <div className="text-right hidden md:block space-y-1">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</p>
                                        <Badge variant={scan.results.atsScore > 70 ? 'success' : 'warning'}>
                                            {scan.results.atsScore > 70 ? 'Excellent' : 'Improving'}
                                        </Badge>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                                        <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-white" />
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
