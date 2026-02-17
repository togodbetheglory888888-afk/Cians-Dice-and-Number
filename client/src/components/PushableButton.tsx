import React from 'react';
import { cn } from "@/lib/utils";

interface PushableButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  fullWidth?: boolean;
}

export function PushableButton({ 
  children, 
  className, 
  variant = 'primary', 
  fullWidth = false,
  ...props 
}: PushableButtonProps) {
  
  const colors = {
    primary: 'bg-blue-500 hover:bg-blue-400',
    secondary: 'bg-yellow-400 hover:bg-yellow-300 text-slate-900',
    accent: 'bg-green-500 hover:bg-green-400',
    danger: 'bg-red-500 hover:bg-red-400'
  };

  return (
    <button 
      className={cn(
        "btn-pushable group", 
        fullWidth && "w-full",
        className
      )} 
      {...props}
    >
      <span className="btn-shadow"></span>
      <span className="btn-edge"></span>
      <span className={cn(
        "btn-front flex items-center justify-center gap-2", 
        colors[variant],
        variant === 'secondary' ? 'text-slate-900' : 'text-white'
      )}>
        {children}
      </span>
    </button>
  );
}
