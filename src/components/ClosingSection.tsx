import React, { useEffect, useState } from 'react';
import { Flag, Heart, Star, ArrowUp, Crown, Shield } from 'lucide-react';

const ClosingSection = () => {
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number}>>([]);

  useEffect(() => {
    // Create celebratory particles
    const createParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100
      }));

      setParticles(newParticles);

      setTimeout(() => {
        setParticles([]);
      }, 5000);
    };

    createParticles();
    const interval = setInterval(createParticles, 8000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      className="min-h-screen section-bg py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/3801463/pexels-photo-3801463.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
      }}
    >
      {/* Dark overlay with patriotic gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-900/90 via-black/80 to-green-900/90"></div>

      {/* Floating particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle-dark"
          style={{
            left: particle.x + '%',
            top: particle.y + '%',
            background: 'rgba(255, 215, 0, 0.9)',
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Waving flag animation */}
          <div className="mb-16 flex justify-center">
            <div className="wave-flag relative w-56 h-36 bg-gradient-to-r from-green-700 to-green-800 rounded-lg shadow-2xl border-4 border-yellow-500">
              <div className="absolute left-0 top-0 w-1/4 h-full bg-white rounded-l-lg"></div>
              <div className="absolute left-10 top-1/2 transform -translate-y-1/2">
                <Star className="text-green-800 w-10 h-10 fill-current" />
                <div className="w-7 h-7 bg-green-800 rounded-full ml-2 mt-2"></div>
              </div>
              {/* Flag glow effect */}
              <div className="absolute inset-0 rounded-lg pulse-glow-dark"></div>
            </div>
          </div>

          {/* Main message */}
          <h2 className="text-6xl md:text-8xl font-bold text-white mb-12 font-serif text-shadow-dark text-glow">
            <span className="block">Pakistan</span>
            <span className="block text-green-300">Zindabad!</span>
          </h2>

          <div className="max-w-5xl mx-auto mb-16">
            <p className="text-2xl md:text-3xl text-green-200 mb-8 text-shadow-dark">
              Thank you for joining us on this magnificent journey through Pakistan's rich history, 
              heroic sacrifices, breathtaking beauty, and promising future.
            </p>
            <p className="text-xl text-green-300 mb-10 text-shadow-dark">
              Let's continue to build a stronger, more prosperous Pakistan together. 
              Our unity, faith, and discipline will guide us toward an even more glorious future.
            </p>
            
            {/* Unity message */}
            <div className="backdrop-blur-dark rounded-xl p-10 mb-12 border border-green-600/30">
              <div className="flex items-center justify-center mb-6">
                <Crown className="text-yellow-400 mr-3" size={32} />
                <span className="text-white text-2xl font-bold text-shadow-dark">Unity • Faith • Discipline</span>
                <Crown className="text-yellow-400 ml-3" size={32} />
              </div>
              <p className="text-green-200 text-xl italic mb-4 text-shadow-dark">
                "With faith, discipline and selfless devotion to duty, there is nothing worthwhile that you cannot achieve."
              </p>
              <cite className="text-green-300 text-lg block text-shadow-dark">- Quaid-e-Azam Muhammad Ali Jinnah</cite>
              
              {/* National symbols */}
              <div className="flex justify-center space-x-8 mt-8">
                <div className="text-center">
                  <Shield className="text-green-400 mx-auto mb-2" size={28} />
                  <div className="text-white text-sm">Defense</div>
                </div>
                <div className="text-center">
                  <Heart className="text-red-400 mx-auto mb-2 fill-current" size={28} />
                  <div className="text-white text-sm">Love</div>
                </div>
                <div className="text-center">
                  <Star className="text-yellow-400 mx-auto mb-2 fill-current" size={28} />
                  <div className="text-white text-sm">Hope</div>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
            <div className="backdrop-blur-dark rounded-xl p-8 border border-green-600/30">
              <div className="text-4xl font-bold text-white mb-3 text-glow">78</div>
              <div className="text-green-300 text-lg">Years of Independence</div>
            </div>
            <div className="backdrop-blur-dark rounded-xl p-8 border border-green-600/30">
              <div className="text-4xl font-bold text-white mb-3 text-glow">220M+</div>
              <div className="text-green-300 text-lg">Proud Pakistanis</div>
            </div>
            <div className="backdrop-blur-dark rounded-xl p-8 border border-green-600/30">
              <div className="text-4xl font-bold text-white mb-3 text-glow">4</div>
              <div className="text-green-300 text-lg">Provinces United</div>
            </div>
            <div className="backdrop-blur-dark rounded-xl p-8 border border-green-600/30">
              <div className="text-4xl font-bold text-white mb-3 text-glow">∞</div>
              <div className="text-green-300 text-lg">Dreams & Hopes</div>
            </div>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="pulse-glow-dark bg-gradient-to-r from-green-700 to-green-800 text-white px-12 py-6 rounded-full font-semibold text-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-110 inline-flex items-center border-2 border-green-600 text-shadow-dark mb-12"
          >
            <ArrowUp className="mr-3" size={24} />
            Back to Top
          </button>

          {/* Final message */}
          <div className="mt-20">
            <div className="flex justify-center space-x-8 mb-8">
              <Flag className="text-green-400 float-dark" size={40} />
              <Star className="text-yellow-400 float-dark" size={40} style={{ animationDelay: '0.7s' }} />
              <Heart className="text-red-400 float-dark fill-current" size={40} style={{ animationDelay: '1.4s' }} />
            </div>
            <p className="text-green-200 text-2xl mb-4 text-shadow-dark">
              Happy Independence Day 2025
            </p>
            <p className="text-white text-3xl font-bold text-shadow-dark text-glow">
              Pakistan Paindabad! 🇵🇰
            </p>
            
            {/* Decorative line */}
            <div className="mt-8 w-64 h-1 bg-gradient-to-r from-green-500 via-white to-green-500 mx-auto rounded shadow-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;