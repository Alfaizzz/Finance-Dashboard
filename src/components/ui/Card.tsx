import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export const Card = ({ children, className = "", title }: CardProps) => (
  <div className={`bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden card-hover ${className}`}>
    {title && (
      <div className="px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{title}</h3>
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);