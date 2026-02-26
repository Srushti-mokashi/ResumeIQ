import React from 'react';
import { cn } from '../utils/cn';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
}

export const Card: React.FC<CardProps> = ({ children, className, title, subtitle }) => {
    return (
        <div className={cn("bg-slate-900 rounded-2xl border border-slate-800 card-shadow card-shadow-hover overflow-hidden", className)}>
            {(title || subtitle) && (
                <div className="px-6 py-5 border-b border-slate-800 bg-slate-800/40">
                    {title && <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>}
                    {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'premium';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    disabled,
    ...props
}) => {
    const variants = {
        primary: 'bg-primary-600 text-white shadow-md shadow-primary-900/30 hover:bg-primary-700 active:bg-primary-800 hover:scale-[1.02]',
        secondary: 'bg-slate-800 text-white shadow-md shadow-black/20 hover:bg-slate-700 active:bg-slate-600 hover:scale-[1.02]',
        outline: 'border border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800 hover:border-slate-600',
        ghost: 'bg-transparent text-slate-400 hover:bg-slate-800 hover:text-white',
        danger: 'bg-red-900/80 text-red-200 hover:bg-red-800 active:bg-red-900 shadow-md shadow-red-950/20',
        premium: 'bg-gradient-to-r from-primary-600 to-orange-700 text-white shadow-lg shadow-primary-900/40 hover:scale-[1.02]',
    };

    const sizes = {
        sm: 'px-3 py-2 text-xs',
        md: 'px-5 py-2.5 text-sm',
        lg: 'px-7 py-3 text-base',
    };

    return (
        <button
            className={cn(
                'inline-flex items-center justify-center rounded-xl font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                sizes[size],
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : null}
            {children}
        </button>
    );
};

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'success' | 'warning' | 'error' | 'info' | 'gray';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'info', className }) => {
    const variants = {
        success: 'bg-emerald-900/30 text-emerald-400 border-emerald-800/50',
        warning: 'bg-orange-900/30 text-orange-400 border-orange-800/50',
        error: 'bg-red-900/30 text-red-400 border-red-800/50',
        info: 'bg-primary-900/30 text-primary-400 border-primary-800/50',
        gray: 'bg-slate-800 text-slate-400 border-slate-700',
    };

    return (
        <span className={cn('px-3 py-1 rounded-lg text-xs font-bold border tracking-wide uppercase', variants[variant], className)}>
            {children}
        </span>
    );
};
