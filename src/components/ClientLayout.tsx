'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MobileBottomBar from '../components/MobileBottomBar';
import AnalyticsTracker from './AnalyticsTracker';

const ServicesModal = dynamic(() => import('../components/ServicesModal'), {
  ssr: false,
});

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isServicesModalOpen, setIsServicesModalOpen] = useState(false);

  return (
    <div className="app-root" suppressHydrationWarning>
      {/* Automated Google Analytics Event Tracking for Calls, Emails, Social & External Links */}
      <AnalyticsTracker />

      {/* Top Header & Navigation */}
      <Header onOpenServices={() => setIsServicesModalOpen(true)} />

      {/* Main Page Content */}
      <main id="main-content">
        {children}
      </main>

      {/* Footer Section */}
      <Footer />

      {/* Mobile Fixed Bottom Action Bar */}
      <MobileBottomBar onOpenServices={() => setIsServicesModalOpen(true)} />

      {/* Services Modal - only loaded when opened */}
      {isServicesModalOpen && (
        <ServicesModal
          isOpen={isServicesModalOpen}
          onClose={() => setIsServicesModalOpen(false)}
        />
      )}
    </div>
  );
}
