import React, { useEffect, useState } from 'react';
import { Plane } from 'lucide-react';

const FlyingJets = () => {
  const [jets, setJets] = useState<Array<{id: number, delay: number, height: number}>>([]);

  useEffect(() => {
    const createJet = () => {
      const newJet = {
        id: Date.now(),
        delay: 0,
        height: Math.random() * 40 + 10 // Random height between 10% and 50%
      };

      setJets(prev => [...prev, newJet]);

      // Remove jet after animation completes
      setTimeout(() => {
        setJets(prev => prev.filter(jet => jet.id !== newJet.id));
      }, 8000);
    };

    // Create jets at intervals
    const interval = setInterval(createJet, 6000);
    
    // Create first jet immediately
    createJet();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {jets.map(jet => (
        <div
          key={jet.id}
          className="flying-jet"
          style={{
            top: `${jet.height}%`,
            animationDelay: `${jet.delay}s`
          }}
        >
          <Plane 
            className="text-gray-600 transform rotate-12" 
            size={24} 
          />
        </div>
      ))}
    </div>
  );
};

export default FlyingJets;