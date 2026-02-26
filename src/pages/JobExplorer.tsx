import React from 'react';
import { useResume } from '../hooks/useResume';
import { Card, Button, Badge } from '../components/UI';
import { Briefcase, BookOpen, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

export const JobExplorer: React.FC = () => {
    const { jobRoles, targetRole, setTargetRole } = useResume();

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div>
                <h1 className="text-4xl font-black text-white mb-3 tracking-tight">Job Explorer</h1>
                <p className="text-base text-slate-400 font-medium">Browse available roles and target one to customize your AI analysis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {jobRoles.map((role) => (
                    <Card
                        key={role.id}
                        className={cn(
                            "relative flex flex-col h-full group transition-all duration-500 border-2",
                            targetRole === role.id ? "border-primary-500 scale-[1.02] shadow-2xl shadow-primary-950/50" : "hover:border-slate-700 border-slate-800 shadow-xl shadow-black/50"
                        )}
                    >
                        {targetRole === role.id && (
                            <div className="absolute top-4 right-4 z-20">
                                <Badge variant="success" className="bg-primary-600 text-white border-none px-4 py-1.5 shadow-lg shadow-primary-900/40">ACTIVE TARGET</Badge>
                            </div>
                        )}
                        <div className="flex flex-col h-full relative z-10">
                            <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700 group-hover:bg-primary-900/20 group-hover:border-primary-500 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm">
                                <Briefcase className="w-7 h-7 text-slate-500 group-hover:text-primary-500 transition-colors" />
                            </div>

                            <h3 className="text-2xl font-black text-white mb-2 tracking-tight">{role.title}</h3>
                            <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed line-clamp-2">{role.description}</p>

                            <div className="space-y-6 mt-auto">
                                <div className="space-y-3">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <BookOpen className="w-3.5 h-3.5 text-primary-500" /> REQUIRED SKILLS
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {role.requiredSkills.map(skill => (
                                            <span
                                                key={skill.name}
                                                className="px-3 py-1 rounded-lg bg-slate-800 text-[10px] font-bold text-slate-400 border border-slate-700 uppercase tracking-wider group-hover:bg-primary-900/20 group-hover:text-primary-400 group-hover:border-primary-800/50 transition-all duration-300"
                                            >
                                                {skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <Button
                                    variant={targetRole === role.id ? 'primary' : 'outline'}
                                    className={cn(
                                        "w-full justify-between h-12 rounded-2xl transition-all duration-300",
                                        targetRole === role.id ? "bg-primary-600 shadow-xl shadow-primary-200" : "hover:border-primary-500 hover:text-primary-600"
                                    )}
                                    onClick={() => setTargetRole(role.id)}
                                    disabled={targetRole === role.id}
                                >
                                    <span className="font-black tracking-tight uppercase">
                                        {targetRole === role.id ? 'Currently Targeted' : 'Target this Role'}
                                    </span>
                                    <ChevronRight className={cn("w-5 h-5 transition-transform duration-300 group-hover:translate-x-1", targetRole === role.id ? "text-white" : "text-primary-500")} />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
