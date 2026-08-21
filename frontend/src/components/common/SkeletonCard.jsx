import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-brand-darkSurface rounded-xl border border-slate-200 dark:border-slate-800 p-4 animate-pulse flex flex-col h-[380px]">
      <div className="bg-slate-200 dark:bg-slate-700 h-44 rounded-lg mb-4"></div>
      <div className="bg-slate-200 dark:bg-slate-700 h-3 w-1/3 rounded mb-2"></div>
      <div className="bg-slate-200 dark:bg-slate-700 h-4 w-full rounded mb-2"></div>
      <div className="bg-slate-200 dark:bg-slate-700 h-4 w-2/3 rounded mb-4"></div>
      <div className="mt-auto flex justify-between items-center">
        <div className="bg-slate-200 dark:bg-slate-700 h-6 w-1/2 rounded"></div>
        <div className="bg-slate-200 dark:bg-slate-700 h-8 w-20 rounded"></div>
      </div>
    </div>
  );
}