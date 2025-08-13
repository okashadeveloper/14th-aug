import React, { useEffect, useRef, useState } from 'react';
import { Target, TrendingUp, Lightbulb, Globe, Rocket, Users, Zap, Leaf } from 'lucide-react';

const visionItems = [
  {
    title: 'Digital Pakistan 2030',
    description: 'Transforming into a leading digital economy with advanced technology infrastructure, AI integration, and comprehensive digital literacy programs.',
    icon: Globe,
    progress: 78,
    color: 'from-blue-600 to-blue-800',
    target: '2030'
  },
  {
    title: 'Economic Powerhouse',
    description: 'Achieving sustainable economic development through innovation, strategic exports, CPEC benefits, and robust industrial growth.',
    icon: TrendingUp,
    progress: 65,
    color: 'from-green-600 to-green-800',
    target: '2035'
  },
  {
    title: 'Education Revolution',
    description: 'Ensuring quality education access for every Pakistani citizen, building a knowledgeable society with world-class universities and research.',
    icon: Lightbulb,
    progress: 82,
    color: 'from-purple-600 to-purple-800',
    target: '2028'
  },
  {
    title: 'Innovation & Technology Hub',
    description: 'Becoming a regional leader in research, development, technological innovation, and emerging technologies like quantum computing.',
    icon: Rocket,
    progress: 58,
    color: 'from-orange-600 to-orange-800',
    target: '2032'
  },
  {
    title: 'Social Harmony & Unity',
    description: 'Building an inclusive society where diversity is celebrated, unity is strengthened, and every citizen enjoys equal opportunities.',
    icon: Users,
    progress: 75,
    color: 'from-pink-600 to-pink-800',
    target: '2027'
  },
  {
    title: 'Green & Sustainable Future',
    description: 'Leading environmental conservation efforts, renewable energy initiatives, and climate change mitigation strategies.',
    icon: Leaf,
    progress: 70,
    color: 'from-teal-600 to-teal-800',
    target: '2030'
  },
  {
    title: 'Energy Independence',
    description: 'Achieving complete energy security through renewable sources, nuclear power, and innovative energy storage solutions.',
    icon: Zap,
    progress: 63,
    color: 'from-yellow-600 to-yellow-800',
    target: '2035'
  },
  {
    title: 'Global Leadership',
    description: 'Establishing Pakistan as a respected global leader in diplomacy, peacekeeping, and international cooperation.',
    icon: Target,
    progress: 68,
    color: 'from-indigo-600 to-indigo-800',
    target: '2040'
  }
];

const FutureVision = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [confetti, setConfetti] = useState<Array<{id: number, x: number, color: string}>>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.vision-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Create celebratory confetti effect
    const createConfetti = () => {
      const colors = ['#22C55E', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4'];
      const newPieces = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));

      setConfetti(prev => [...prev, ...newPieces]);

      setTimeout(() => {
        setConfetti(prev => prev.filter(piece => !newPieces.find(p => p.id === piece.id)));
      }, 4000);
    };

    const interval = setInterval(createConfetti, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen section-bg py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
      }}
    >
      {/* Dark overlay with green tint */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-green-900/60 to-black/80"></div>

      {/* Floating confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="confetti-dark"
          style={{
            left: piece.x + '%',
            backgroundColor: piece.color,
            animationDelay: Math.random() + 's'
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="section-title-dark text-6xl md:text-7xl font-bold text-white mb-8 font-serif text-shadow-dark text-glow">
            Our Future Vision
          </h2>
          <p className="text-2xl text-green-300 max-w-4xl mx-auto text-shadow-dark">
            Building a prosperous, innovative, and inclusive Pakistan for generations to come - 
            where dreams become reality and potential knows no bounds
          </p>
          <div className="mt-8 w-40 h-1 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 mx-auto rounded shadow-lg"></div>
        </div>

        {/* Vision Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-8xl mx-auto mb-20">
          {visionItems.map((item, index) => {
            const Icon = item.icon;
            const isVisible = visibleItems.has(index);

            return (
              <div
                key={index}
                className={`vision-item transform transition-all duration-1000 hover:scale-110 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-20'
                }`}
                data-index={index}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="backdrop-blur-dark rounded-xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 h-full border border-green-600/30 hover:border-green-400/60">
                  {/* Icon with gradient background */}
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center mb-6 mx-auto shadow-lg`}>
                    <Icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 text-center text-shadow-dark">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6 text-center text-shadow-dark">
                    {item.description}
                  </p>

                  {/* Progress bar */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-medium text-gray-400">Progress</span>
                      <span className="text-xs font-bold text-white">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 shadow-inner">
                      <div
                        className={`bg-gradient-to-r ${item.color} h-3 rounded-full transition-all duration-1500 ease-out shadow-lg`}
                        style={{
                          width: isVisible ? `${item.progress}%` : '0%',
                          transitionDelay: `${index * 100 + 700}ms`
                        }}
                      />
                    </div>
                  </div>

                  {/* Target year */}
                  <div className="text-center">
                    <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${item.color} text-white text-sm font-bold shadow-lg`}>
                      Target: {item.target}
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="flex justify-center space-x-2 mt-6">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 0.3}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inspirational quote and statistics */}
        <div className="backdrop-blur-dark rounded-xl p-12 max-w-6xl mx-auto text-center border border-green-600/30">
          <blockquote className="text-3xl md:text-4xl font-light italic mb-6 text-white text-shadow-dark">
            "Think a hundred times before you take a decision, but once that decision is taken, stand by it as one man."
          </blockquote>
          <cite className="text-green-300 text-xl text-shadow-dark">- Quaid-e-Azam Muhammad Ali Jinnah</cite>
          
          <div className="mt-12 grid md:grid-cols-5 gap-6 text-center">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold text-white mb-2 text-glow">2030</div>
              <div className="text-sm text-green-300">Vision Year</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold text-white mb-2 text-glow">220M+</div>
              <div className="text-sm text-green-300">Citizens United</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold text-white mb-2 text-glow">$1T+</div>
              <div className="text-sm text-green-300">Economy Target</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold text-white mb-2 text-glow">100%</div>
              <div className="text-sm text-green-300">Digital Literacy</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-4xl font-bold text-white mb-2 text-glow">∞</div>
              <div className="text-sm text-green-300">Potential</div>
            </div>
          </div>

          <div className="mt-10">
            <button className="pulse-glow-dark bg-gradient-to-r from-green-700 to-blue-700 text-white px-10 py-4 rounded-full font-semibold text-lg hover:from-green-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-110 border-2 border-green-600">
              Join Pakistan's Future Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureVision;