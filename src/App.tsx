import React, { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import HistorySection from './components/HistorySection';
import WarsSection from './components/WarsSection';
import BeautifulPlaces from './components/BeautifulPlaces';
import FutureVision from './components/FutureVision';
import ClosingSection from './components/ClosingSection';
import AnimatedCursor from './components/AnimatedCursor';
import JF17Jets from './components/JF17Jets';
import BackToTop from './components/BackToTop';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Simulate loading time for dramatic effect
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <AnimatedCursor />
      <JF17Jets />
      
      <HeroSection />
      <HistorySection />
      <WarsSection />
      <BeautifulPlaces />
      <FutureVision />
      <ClosingSection />
      
      <BackToTop />
    </div>
  );
}

export default App;