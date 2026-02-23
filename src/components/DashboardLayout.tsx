import React from 'react';
import {
    LayoutDashboard,
    Target,
    FileCheck,
    Briefcase,
    Settings,
    LogOut,
    ChevronRight,
    BrainCircuit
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
            "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
            active
                ? "bg-primary-600 text-white shadow-lg shadow-primary-200"
                : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        )}
    >
        <div className="flex items-center gap-3">
            <Icon className={cn("w-5 h-5", active ? "text-white" : "text-gray-400 group-hover:text-primary-600")} />
            <span className="font-medium">{label}</span>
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
    ];

    return (
        <div className="flex min-h-screen bg-[#f9fafb]">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col fixed h-full">
                <div className="flex items-center gap-2 px-2 mb-10">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white">
                        <BrainCircuit className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Resume<span className="text-primary-600">IQ</span></h1>
                </div>

                <nav className="flex-1 space-y-2">
                    <p className="px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Core Modules</p>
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

                <div className="pt-6 border-t border-gray-100 space-y-2">
                    <SidebarItem icon={Settings} label="Settings" onClick={() => { }} />
                    <SidebarItem icon={LogOut} label="Log Out" onClick={() => { }} />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-72">
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 px-10 flex items-center justify-between sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            {sections.find(s => s.id === activeSection)?.label || 'Dashboard'}
                        </h2>
                        <p className="text-sm text-gray-500">Welcome back, analyze your career growth.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right mr-2">
                            <p className="text-sm font-semibold text-gray-900">Professional User</p>
                            <p className="text-xs text-primary-600 font-medium">Enterprise Plan</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center font-bold text-blue-600">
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
