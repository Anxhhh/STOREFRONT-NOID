import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { NavDrawer } from './NavDrawer';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { ToastContainer } from './ToastContainer';
import { CosmicStarfield3D } from './three/CosmicStarfield3D';
import { ScrollProgressBar } from './MotionPrimitives';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative">
      <ScrollProgressBar />
      <CosmicStarfield3D />
      {/* Subtle top ambient crimson glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 h-[460px] bg-noid-radial opacity-45 z-0"
      />
      <AnnouncementBar />
      <Header />
      <NavDrawer />
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <ToastContainer />
    </div>
  );
};
