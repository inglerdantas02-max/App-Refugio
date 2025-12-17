import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-medium text-mist-300 ml-1 uppercase tracking-widest">{label}</label>
      <input 
        className={`px-4 py-4 rounded-xl border border-white/10 bg-white/5 text-mist-50 placeholder:text-mist-500/50 focus:outline-none focus:ring-1 focus:ring-soul-400/50 focus:border-soul-400/50 focus:bg-white/10 transition-all duration-300 ${className}`}
        {...props}
      />
    </div>
  );
};