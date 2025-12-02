import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export const BackgroundVideo: React.FC<{ blur?: boolean }> = ({ blur = false }) => {
  
  useEffect(() => {
    // Ensure Unicorn Studio initializes if the script loaded before this component mounted
    // @ts-ignore
    if (window.UnicornStudio && window.UnicornStudio.init) {
       // @ts-ignore
       window.UnicornStudio.init();
    }
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
            opacity: 1, 
            filter: blur ? 'blur(20px) brightness(0.4)' : 'blur(0px) brightness(0.8)' 
        }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 h-full w-full"
      >
        {/* Unicorn Studio Embed */}
        <div 
            data-us-project="UA4O0qBSv15U4bJUrceu" 
            style={{ width: '100%', height: '100%' }}
        ></div>
      </motion.div>
      
      {/* Overlay Gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
};