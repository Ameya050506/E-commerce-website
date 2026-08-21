import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-brand-lightBg dark:bg-brand-darkBg text-slate-800 dark:text-slate-100">
      <Header />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-6">
        {children}
      </main>
      <Footer />
    </div>
  );
}