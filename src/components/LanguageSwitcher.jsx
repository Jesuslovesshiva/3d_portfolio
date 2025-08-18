import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext.jsx';

const LanguageSwitcher = () => {
  const { language, setLanguage, isGerman } = useLanguage();

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md rounded-full p-1 border border-white/10">
        {/* German Flag */}
        <motion.button
          onClick={() => handleLanguageChange('de')}
          className={`relative w-10 h-10 rounded-full overflow-hidden transition-all duration-300 ${
            isGerman 
              ? 'ring-2 ring-yellow-400 shadow-lg scale-110' 
              : 'hover:scale-105 opacity-70 hover:opacity-100'
          }`}
          whileHover={{ scale: isGerman ? 1.1 : 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-full h-full flex flex-col">
            <div className="h-1/3 bg-black"></div>
            <div className="h-1/3 bg-red-600"></div>
            <div className="h-1/3 bg-yellow-400"></div>
          </div>
          {isGerman && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-full"
            />
          )}
        </motion.button>

        {/* English Flag */}
        <motion.button
          onClick={() => handleLanguageChange('en')}
          className={`relative w-10 h-10 rounded-full overflow-hidden transition-all duration-300 ${
            !isGerman 
              ? 'ring-2 ring-blue-400 shadow-lg scale-110' 
              : 'hover:scale-105 opacity-70 hover:opacity-100'
          }`}
          whileHover={{ scale: !isGerman ? 1.1 : 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* UK Flag - Simplified */}
          <div className="w-full h-full bg-blue-600 relative">
            {/* White cross */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full bg-white"
                   style={{
                     clipPath: 'polygon(40% 0%, 60% 0%, 60% 40%, 100% 40%, 100% 60%, 60% 60%, 60% 100%, 40% 100%, 40% 60%, 0% 60%, 0% 40%, 40% 40%)'
                   }}
              ></div>
            </div>
            {/* Red cross */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-full bg-red-600"
                   style={{
                     clipPath: 'polygon(45% 0%, 55% 0%, 55% 45%, 100% 45%, 100% 55%, 55% 55%, 55% 100%, 45% 100%, 45% 55%, 0% 55%, 0% 45%, 45% 45%)'
                   }}
              ></div>
            </div>
          </div>
          {!isGerman && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full"
            />
          )}
        </motion.button>
      </div>

      {/* Language Label */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mt-2"
      >
        <span className="text-xs text-white/70 font-medium">
          {isGerman ? 'DE' : 'EN'}
        </span>
      </motion.div>
    </div>
  );
};

export default LanguageSwitcher;