import React from 'react';
import Navigation from './shared/Navigation';
import Footer from './shared/Footer';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main className="pt-24">
        {children}
      </main>
      <Footer />
    </>
  );
}
