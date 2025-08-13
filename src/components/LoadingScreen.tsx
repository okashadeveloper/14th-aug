import React, { useEffect, useState } from 'react';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen">
      <div className="loading-flag loading-pulse"></div>
      <h1 className="text-4xl font-bold text-white mb-4 text-glow font-serif">
        Pakistan Independence Day
      </h1>
      <p className="text-green-300 text-lg mb-8">14th August 1947 - 2025</p>
      
      <div className="w-80 bg-gray-800 rounded-full h-2 mb-4">
        <div 
          className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <p className="text-white text-sm">Loading {progress}%</p>
      
      {progress === 100 && (
        <p className="text-green-400 text-sm mt-2 animate-pulse">Ready to explore...</p>
      )}
    </div>
  );
};

export default LoadingScreen;