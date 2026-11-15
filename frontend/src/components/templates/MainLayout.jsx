import React from 'react';
import Navbar from '../organisms/Navbar';
import Footer from '../organisms/Footer';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-700">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
