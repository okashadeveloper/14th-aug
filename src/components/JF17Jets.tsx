import React, { useEffect, useState } from 'react';

const JF17Jets = () => {
  const [jets, setJets] = useState<Array<{id: number, delay: number, height: number, size: number}>>([]);

  useEffect(() => {
    const createJet = () => {
      const newJet = {
        id: Date.now(),
        delay: 0,
        height: Math.random() * 50 + 10, // Random height between 10% and 60%
        size: Math.random() * 20 + 40 // Random size between 40px and 60px
      };

      setJets(prev => [...prev, newJet]);

      // Remove jet after animation completes
      setTimeout(() => {
        setJets(prev => prev.filter(jet => jet.id !== newJet.id));
      }, 12000);
    };

    // Create jets at intervals
    const interval = setInterval(createJet, 8000);
    
    // Create first jet after a short delay
    setTimeout(createJet, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {jets.map(jet => (
        <div
          key={jet.id}
          className="jf17-jet"
          style={{
            top: `${jet.height}%`,
            animationDelay: `${jet.delay}s`
          }}
        >
          {/* JF-17 Thunder silhouette */}
          <svg 
            width={jet.size} 
            height={jet.size * 0.6} 
            viewBox="0 0 100 60" 
            className="text-gray-700 drop-shadow-2xl"
          >
            <path 
              d="M10,30 L20,25 L30,20 L50,18 L70,20 L85,25 L90,30 L85,35 L70,40 L50,42 L30,40 L20,35 Z M30,30 L40,15 L60,15 L70,30 M30,30 L40,45 L60,45 L70,30" 
              fill="currentColor" 
              opacity="0.8"
            />
            {/* Engine exhaust trail */}
            <circle cx="15" cy="30" r="2" fill="#ff6b35" opacity="0.6" />
            <circle cx="10" cy="30" r="1.5" fill="#ff8c42" opacity="0.4" />
            <circle cx="5" cy="30" r="1" fill="#ffa726" opacity="0.2" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default JF17Jets;