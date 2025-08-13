import React, { useEffect, useRef, useState } from 'react';
import { Plane, Shield, Award, Target, Sword, Crosshair } from 'lucide-react';

const wars = [
  {
    title: 'First Kashmir War (1947-1948)',
    description: 'The first major conflict over the disputed region of Kashmir. Pakistani forces, including tribal fighters, fought valiantly to secure territory that rightfully belonged to Pakistan.',
    casualties: 'Thousands of brave martyrs',
    outcome: 'Ceasefire line established, Pakistan secured significant territory',
    image: 'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Shield,
    intensity: 'high'
  },
  {
    title: 'Second Kashmir War (1965)',
    description: 'A 17-day war that demonstrated Pakistan\'s military prowess. Operation Gibraltar and the subsequent conflict showcased the courage of Pakistani armed forces.',
    casualties: 'Heroes who gave their lives for Kashmir',
    outcome: 'Tashkent Agreement signed, military objectives achieved',
    image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Award,
    intensity: 'extreme'
  },
  {
    title: 'Bangladesh Liberation War (1971)',
    description: 'A complex civil war that led to the creation of Bangladesh. Despite the challenges, Pakistani forces fought with honor in difficult circumstances.',
    casualties: 'Massive human cost on all sides',
    outcome: 'East Pakistan became Bangladesh, lessons learned',
    image: 'https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Target,
    intensity: 'severe'
  },
  {
    title: 'Kargil Conflict (1999)',
    description: 'High-altitude warfare in the treacherous Kargil sector. Pakistani forces demonstrated exceptional mountaineering and combat skills in extreme conditions.',
    casualties: 'Mountain warriors who conquered peaks',
    outcome: 'International intervention, strategic lessons gained',
    image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Crosshair,
    intensity: 'high'
  },
  {
    title: 'War on Terror (2001-2021)',
    description: 'Pakistan\'s crucial role in the global war on terror, fighting extremism on multiple fronts while protecting national sovereignty and civilian populations.',
    casualties: 'Soldiers and civilians in the fight against terrorism',
    outcome: 'Significant progress in counter-terrorism operations',
    image: 'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Sword,
    intensity: 'ongoing'
  }
];

const WarsSection = () => {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [battleEffects, setBattleEffects] = useState<Array<{id: number, x: number, y: number, type: string}>>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.war-card');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Create ambient battle effects
    const createBattleEffects = () => {
      const effects = ['smoke', 'blood', 'spark'];
      const newEffect = {
        id: Date.now(),
        x: Math.random() * window.innerWidth,
        y: window.innerHeight - Math.random() * 300,
        type: effects[Math.floor(Math.random() * effects.length)]
      };
      
      setBattleEffects(prev => [...prev, newEffect]);
      
      setTimeout(() => {
        setBattleEffects(prev => prev.filter(effect => effect.id !== newEffect.id));
      }, 4000);
    };

    const interval = setInterval(createBattleEffects, 1500);
    return () => clearInterval(interval);
  }, []);

  const createInteractiveBattleEffect = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Create smoke effect
    const smokeEl = document.createElement('div');
    smokeEl.className = 'smoke-trail';
    smokeEl.style.left = x + 'px';
    smokeEl.style.top = y + 'px';
    smokeEl.style.width = '30px';
    smokeEl.style.height = '30px';
    event.currentTarget.appendChild(smokeEl);

    setTimeout(() => smokeEl.remove(), 4000);

    // Create blood splatter effect
    const bloodEl = document.createElement('div');
    bloodEl.className = 'blood-splatter';
    bloodEl.style.left = (x + Math.random() * 60 - 30) + 'px';
    bloodEl.style.top = (y + Math.random() * 60 - 30) + 'px';
    bloodEl.style.width = '8px';
    bloodEl.style.height = '12px';
    event.currentTarget.appendChild(bloodEl);

    setTimeout(() => bloodEl.remove(), 3000);
  };

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen section-bg py-20 relative overflow-hidden broken-wall"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
      }}
    >
      {/* War overlay with broken wall effect */}
      <div className="absolute inset-0 war-overlay"></div>

      {/* Ambient battle effects */}
      {battleEffects.map(effect => (
        <div
          key={effect.id}
          className={`${effect.type === 'smoke' ? 'smoke-trail' : effect.type === 'blood' ? 'blood-splatter' : 'sparkle-dark'}`}
          style={{
            left: effect.x + 'px',
            top: effect.y + 'px',
            width: effect.type === 'smoke' ? '40px' : effect.type === 'blood' ? '6px' : '8px',
            height: effect.type === 'smoke' ? '40px' : effect.type === 'blood' ? '10px' : '8px',
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="section-title-dark text-6xl md:text-7xl font-bold text-white mb-8 font-serif text-shadow-dark text-glow">
            Wars & Conflicts
          </h2>
          <p className="text-2xl text-red-300 max-w-3xl mx-auto text-shadow-dark">
            Honoring the brave souls who defended our motherland with their blood and sacrifice
          </p>
          <div className="mt-8 flex justify-center">
            <div className="w-32 h-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 rounded shadow-lg"></div>
          </div>
        </div>

        {/* Wars Grid */}
        <div className="grid lg:grid-cols-2 gap-10 max-w-7xl mx-auto">
          {wars.map((war, index) => {
            const Icon = war.icon;
            const isVisible = visibleCards.has(index);

            return (
              <div
                key={index}
                className={`war-card backdrop-blur-dark rounded-xl overflow-hidden shadow-2xl transform transition-all duration-1000 cursor-crosshair hover:scale-105 border-2 ${
                  war.intensity === 'extreme' ? 'border-red-600' :
                  war.intensity === 'severe' ? 'border-orange-600' :
                  war.intensity === 'high' ? 'border-yellow-600' :
                  'border-gray-600'
                } ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-20'
                }`}
                data-index={index}
                style={{ transitionDelay: `${index * 200}ms` }}
                onClick={createInteractiveBattleEffect}
              >
                {/* War image background */}
                <div 
                  className="relative h-64 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${war.image}')`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  <div className={`absolute top-6 right-6 p-4 rounded-full ${
                    war.intensity === 'extreme' ? 'bg-red-600' :
                    war.intensity === 'severe' ? 'bg-orange-600' :
                    war.intensity === 'high' ? 'bg-yellow-600' :
                    'bg-gray-600'
                  } shadow-lg`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  
                  {/* Battle particles */}
                  <div className="absolute inset-0">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="sparkle-dark"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          width: '6px',
                          height: '6px',
                          animationDelay: `${i * 0.4}s`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Intensity indicator */}
                  <div className="absolute bottom-4 left-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                      war.intensity === 'extreme' ? 'bg-red-600 text-red-100' :
                      war.intensity === 'severe' ? 'bg-orange-600 text-orange-100' :
                      war.intensity === 'high' ? 'bg-yellow-600 text-yellow-100' :
                      'bg-gray-600 text-gray-100'
                    }`}>
                      {war.intensity.toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="p-8 relative">
                  <h3 className="text-2xl font-bold text-white mb-4 text-shadow-dark">{war.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed text-shadow-dark">{war.description}</p>
                  
                  <div className="border-t border-gray-600 pt-6">
                    <div className="grid grid-cols-1 gap-4 text-sm">
                      <div>
                        <span className="text-red-400 font-bold">Martyrs:</span>
                        <p className="text-gray-400 mt-1">{war.casualties}</p>
                      </div>
                      <div>
                        <span className="text-green-400 font-bold">Outcome:</span>
                        <p className="text-gray-400 mt-1">{war.outcome}</p>
                      </div>
                    </div>
                  </div>

                  {/* Memorial elements */}
                  <div className="absolute -top-3 -right-3 w-20 h-20 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center text-white font-bold text-xs transform rotate-12 shadow-lg">
                    <div className="text-center">
                      <div>HONOR</div>
                      <div>VALOR</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Memorial message */}
        <div className="text-center mt-20 backdrop-blur-dark rounded-xl p-10 max-w-5xl mx-auto border border-red-600/30">
          <div className="mb-6">
            <Sword className="text-red-400 mx-auto mb-4" size={48} />
          </div>
          <h3 className="text-3xl font-bold text-white mb-6 text-shadow-dark">In Memory of Our Martyrs</h3>
          <p className="text-red-200 text-xl italic mb-6 text-shadow-dark">
            "The blood of martyrs is the seed of freedom. Their sacrifice shall never be forgotten, 
            their courage shall forever inspire us, and their memory shall live on in the heart of every Pakistani."
          </p>
          <div className="flex justify-center space-x-3 mt-8">
            {[...Array(21)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-red-500 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
          <p className="text-gray-400 text-sm mt-4">21-gun salute for our fallen heroes</p>
        </div>
      </div>
    </section>
  );
};

export default WarsSection;