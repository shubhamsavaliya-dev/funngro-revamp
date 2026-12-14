import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ActivePage, Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { AboutPage } from './pages/AboutPage';
import { PlatformPage } from './pages/PlatformPage';

export const App: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'teen' | 'company'>('teen');

  const isPlatformRoute =
    location.pathname === '/platform' || location.pathname === '/how-it-works';
  const activePage: ActivePage = isPlatformRoute ? 'platform' : 'about';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const handleNavigate = (page: ActivePage) => {
    navigate(page === 'platform' ? '/platform' : '/');
  };

  const handleOpenDownload = (mode: 'teen' | 'company' = 'teen') => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFC] text-[#0B132B]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenDownload={() => handleOpenDownload('teen')}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <AboutPage
                    onOpenDownload={handleOpenDownload}
                    onGoToPlatform={() => handleNavigate('platform')}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <AboutPage
                    onOpenDownload={handleOpenDownload}
                    onGoToPlatform={() => handleNavigate('platform')}
                  />
                }
              />
              <Route
                path="/platform"
                element={<PlatformPage onOpenDownload={handleOpenDownload} />}
              />
              <Route
                path="/how-it-works"
                element={<PlatformPage onOpenDownload={handleOpenDownload} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenDownload={() => handleOpenDownload('teen')}
      />

      <DownloadModal
        key={modalMode}
        isOpen={modalOpen}
        initialMode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};

export default App;
