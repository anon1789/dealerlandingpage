import React, { useState } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { LandingPage } from './components/LandingPage';
import { ApplicationForm } from './components/ApplicationForm';
import { AppView } from './types';
import { motion, AnimatePresence } from 'framer-motion';
import { ZeekrLogo } from './components/ZeekrLogo';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('landing');

  return (
    <div className="relative min-h-screen w-full bg-black text-white selection:bg-orange-500/30 selection:text-white">
      {/* Shared Background - Blurs when in form mode */}
      <BackgroundVideo blur={view === 'wizard'} />

      {/* Main Content Area */}
      <main className="relative flex min-h-screen flex-col">
        {/* Header / Logo (Always visible but subtle) */}
        <header className="absolute top-0 left-0 z-50 w-full p-6 sm:p-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
                    <ZeekrLogo />
                </div>
                {view === 'wizard' && (
                     <div className="text-xs font-mono text-white/30 hidden sm:block">APPLICATION ID: #ZK-2024-882</div>
                )}
            </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              transition={{ duration: 0.6 }}
              className="flex-grow"
            >
              <LandingPage onStart={() => setView('wizard')} />
            </motion.div>
          ) : (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-grow"
            >
              <ApplicationForm onBackToLanding={() => setView('landing')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;