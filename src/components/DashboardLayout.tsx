import React from 'react';
import {
    LayoutDashboard,
    Target,
    FileCheck,
    Briefcase,
    Settings,
    LogOut,
    ChevronRight,
    BrainCircuit,
    History as HistoryIcon,
    Compass
} from 'lucide-react';
import { cn } from '../utils/cn';

interface SidebarItemProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
    onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={cn(
            "w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group mb-1",
            active
                ? "bg-primary-600 text-white shadow-lg shadow-primary-900/50 scale-[1.02]"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
        )}
    >
        <div className="flex items-center gap-3">
            <Icon className={cn("w-5 h-5 transition-transform duration-300 group-hover:scale-110", active ? "text-white" : "text-slate-500 group-hover:text-primary-500")} />
            <span className="font-bold tracking-tight">{label}</span>
        </div>
        {active && <ChevronRight className="w-4 h-4" />}
    </button>
);

interface DashboardLayoutProps {
    children: React.ReactNode;
    activeSection: string;
    onSectionChange: (section: string) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
    children,
    activeSection,
    onSectionChange
}) => {
    const sections = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'skill-scan', label: 'SkillScan AI', icon: Target },
        { id: 'resume-rank', label: 'ResumeRank AI', icon: FileCheck },
        { id: 'job-match', label: 'JobMatch AI', icon: Briefcase },
        { id: 'history', label: 'Scan History', icon: HistoryIcon },
        { id: 'job-explorer', label: 'Job Explorer', icon: Compass },
    ];

    return (
        <div className="flex min-h-screen bg-slate-950 font-['Outfit'] text-slate-50">
            {/* Sidebar */}
            <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col fixed h-full z-20 shadow-xl">
                <div className="flex items-center gap-3 px-2 mb-12">
                    <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-900/40">
                        <BrainCircuit className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-black text-white tracking-tighter">Resume<span className="text-primary-500">IQ</span></h1>
                </div>

                <nav className="flex-1 space-y-1">
                    <p className="px-3 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em] mb-4">Core Modules</p>
                    {sections.map((section) => (
                        <SidebarItem
                            key={section.id}
                            icon={section.icon}
                            label={section.label}
                            active={activeSection === section.id}
                            onClick={() => onSectionChange(section.id)}
                        />
                    ))}
                </nav>

                <div className="pt-6 border-t border-slate-100 space-y-1">
                    <SidebarItem icon={Settings} label="Settings" onClick={() => { }} />
                    <SidebarItem icon={LogOut} label="Log Out" onClick={() => { }} />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-72">
                {/* Header */}
                <header className="h-24 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-12 flex items-center justify-between sticky top-0 z-10">
                    <div>
                        <h2 className="text-2xl font-black text-white tracking-tight">
                            {sections.find(s => s.id === activeSection)?.label || 'Dashboard'}
                        </h2>
                        <p className="text-sm font-medium text-slate-400">Analyze your career growth with AI.</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <p className="text-sm font-black text-white tracking-tight">Professional User</p>
                            <p className="text-xs font-bold text-primary-500 flex items-center justify-end gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" /> Enterprise Plan
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-slate-800 rounded-2xl border-2 border-slate-700 shadow-sm flex items-center justify-center font-black text-primary-500 text-lg">
                            PU
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-10 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};
