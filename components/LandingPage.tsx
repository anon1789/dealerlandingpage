import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[1px] h-[60%] bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
          <div className="absolute top-[20%] right-[10%] w-[1px] h-[60%] bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto flex flex-col justify-center h-full">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-left"
        >
            {/* Super Header Label */}
            <div className="flex items-center space-x-4 mb-6">
                <span className="h-[2px] w-8 bg-white"></span>
                <span className="text-white font-mono text-sm tracking-widest uppercase">Zeekr Dealer Network</span>
            </div>

            {/* Massive Typography - VISUAL SYNTHESIS STYLE */}
            <div className="flex flex-col leading-[0.85] tracking-tighter">
                <h1 className="text-[12vw] sm:text-[10rem] font-light text-white mix-blend-difference">
                    FUTURE
                </h1>
                <h1 className="text-[12vw] sm:text-[10rem] font-bold text-white mix-blend-difference ml-[2vw]">
                    MOBILITY
                </h1>
            </div>

            <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between border-t border-white/20 pt-8 max-w-5xl">
                <div className="max-w-xl">
                    <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed">
                    Apply to become an authorized dealer and share our vision. <span className="text-white font-medium">Elevate the experience.</span>
                    </p>
                </div>
                
                <div className="mt-8 md:mt-0">
                    <Button 
                        size="lg" 
                        onClick={onStart}
                        className="group relative bg-white text-black hover:bg-gray-200"
                    >
                        <span className="flex items-center font-bold tracking-tight">
                        START APPLICATION
                        <ArrowRight className="ml-4 h-5 w-5 transition-transform group-hover:translate-x-2" />
                        </span>
                    </Button>
                </div>
            </div>
        </motion.div>

        {/* Bottom Metrics / Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 border-t border-white/20"
        >
             <div className="py-6 border-b md:border-b-0 md:border-r border-white/20 pr-6">
                <h3 className="text-white font-bold text-lg mb-1">01. VERIFICATION</h3>
                <p className="text-white/50 text-sm font-mono">Multi-step security clearance.</p>
             </div>
             <div className="py-6 border-b md:border-b-0 md:border-r border-white/20 px-0 md:px-6">
                <h3 className="text-white font-bold text-lg mb-1">02. ASSESSMENT</h3>
                <p className="text-white/50 text-sm font-mono">Financial & Market review.</p>
             </div>
             <div className="py-6 pl-0 md:pl-6">
                <h3 className="text-white font-bold text-lg mb-1">03. APPROVAL</h3>
                <p className="text-white/50 text-sm font-mono">~15 Minute completion time.</p>
             </div>
        </motion.div>
      </div>

      <div className="fixed bottom-8 right-8 z-0">
         <div className="text-right">
            <div className="text-[10rem] font-bold text-white/5 leading-none select-none pointer-events-none">
                ZK
            </div>
         </div>
      </div>
    </div>
  );
};