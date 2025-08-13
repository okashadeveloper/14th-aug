import React, { useEffect, useState } from 'react';
import { Flag, Star, Heart } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Create dark particles
    const createParticles = () => {
      for (let i = 0; i < 25; i++) {
        setTimeout(() => {
          const particle = document.createElement('div');
          particle.className = 'particle-dark';
          particle.style.left = Math.random() * 100 + '%';
          particle.style.animationDelay = Math.random() * 3 + 's';
          document.querySelector('.hero-container-dark')?.appendChild(particle);
          
          setTimeout(() => particle.remove(), 5000);
        }, i * 150);
      }
    };

    const interval = setInterval(createParticles, 6000);
    createParticles();

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="hero-container-dark relative min-h-screen section-bg overflow-hidden"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 dark-overlay"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 z-10">
        {[...Array(12)].map((_, i) => (
          <Star
            key={i}
            className={`absolute text-green-400/40 animate-pulse`}
            size={Math.random() * 20 + 15}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.7}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 flex items-center justify-center min-h-screen px-4">
        <div className={`text-center ${isVisible ? 'slide-up-dark' : 'opacity-0'}`}>
          {/* Pakistan Flag */}
          <div className="mb-12 flex justify-center">
            <div className="wave-flag relative w-40 h-28 bg-gradient-to-r from-green-700 to-green-800 rounded-lg shadow-2xl border-2 border-green-600">
              <div className="absolute left-0 top-0 w-1/4 h-full bg-white rounded-l-lg"></div>
              <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
                <Star className="text-green-800 w-8 h-8 fill-current" />
                <div className="w-5 h-5 bg-green-800 rounded-full ml-1 mt-1"></div>
              </div>
              {/* Flag glow effect */}
              <div className="absolute inset-0 rounded-lg pulse-glow-dark"></div>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="hero-title-dark font-bold text-7xl md:text-9xl text-white mb-8 font-serif text-shadow-dark">
            <span className="block text-glow">Happy</span>
            <span className="block text-green-300 text-glow">Independence</span>
            <span className="block text-glow">Day</span>
          </h1>

          {/* Subtitle */}
          <div className="text-2xl md:text-4xl text-green-200 mb-10 font-light text-shadow-dark">
            <div className="flex items-center justify-center mb-4">
              <Heart className="text-red-500 mr-3 fill-current animate-pulse" size={32} />
              <span className="text-glow">Pakistan</span>
              <Heart className="text-red-500 ml-3 fill-current animate-pulse" size={32} />
            </div>
            <p className="text-3xl">14th August 1947 - 2025</p>
            <p className="text-xl mt-3 opacity-90 text-yellow-300">78 Years of Freedom & Glory</p>
          </div>

          {/* Call to action */}
          <button className="pulse-glow-dark bg-gradient-to-r from-green-700 to-green-800 text-white px-10 py-5 rounded-full font-semibold text-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-110 border-2 border-green-600 text-shadow-dark">
            Explore Our Glorious Journey
          </button>

          {/* Decorative elements */}
          <div className="mt-12 flex justify-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white text-glow">1947</div>
              <div className="text-green-300 text-sm">Birth Year</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white text-glow">78</div>
              <div className="text-green-300 text-sm">Years Strong</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white text-glow">220M+</div>
              <div className="text-green-300 text-sm">Proud Citizens</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute bottom-20 left-20 float-dark z-30">
        <Flag className="text-green-400/80" size={50} />
      </div>
      <div className="absolute top-32 right-32 float-dark z-30" style={{ animationDelay: '1.5s' }}>
        <Star className="text-yellow-400" size={40} />
      </div>
    </div>
  );
};

export default HeroSection;