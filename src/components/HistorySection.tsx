import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Users, Crown, Building, Scroll } from 'lucide-react';

const timelineEvents = [
  {
    year: '1947',
    title: 'Birth of Pakistan',
    description: 'Pakistan gained independence from British rule on August 14, 1947, under the visionary leadership of Quaid-e-Azam Muhammad Ali Jinnah. A dream became reality.',
    image: 'https://images.pexels.com/photos/8828591/pexels-photo-8828591.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Crown,
    theme: 'golden'
  },
  {
    year: '1948-1949',
    title: 'First Kashmir War',
    description: 'The first major conflict over the disputed territory of Kashmir, establishing Pakistan\'s resolve to defend its territorial integrity.',
    image: 'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Building,
    theme: 'war'
  },
  {
    year: '1956',
    title: 'Islamic Republic',
    description: 'Pakistan adopted its first constitution and became the Islamic Republic of Pakistan, establishing its identity as a modern Islamic state.',
    image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Scroll,
    theme: 'constitutional'
  },
  {
    year: '1965',
    title: 'Second Kashmir War',
    description: 'Another significant conflict with India over Kashmir, demonstrating Pakistan\'s military resilience and strategic capabilities.',
    image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Users,
    theme: 'war'
  },
  {
    year: '1971',
    title: 'Bangladesh Liberation',
    description: 'A challenging period in Pakistan\'s history when East Pakistan became Bangladesh after a civil war, reshaping the nation\'s geography.',
    image: 'https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Users,
    theme: 'transformation'
  },
  {
    year: '1998',
    title: 'Nuclear Power',
    description: 'Pakistan conducted nuclear tests on May 28, 1998, becoming a nuclear power and significantly altering regional and global dynamics.',
    image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Crown,
    theme: 'nuclear'
  },
  {
    year: '2000s',
    title: 'Democratic Progress',
    description: 'Pakistan strengthened its democratic institutions, civilian governance, and worked towards political stability and economic growth.',
    image: 'https://images.pexels.com/photos/1550337/pexels-photo-1550337.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Users,
    theme: 'democratic'
  },
  {
    year: '2025',
    title: 'Modern Pakistan',
    description: 'Today, Pakistan continues to evolve as a developing nation with rich cultural heritage, technological advancement, and a promising future.',
    image: 'https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Building,
    theme: 'modern'
  }
];

const HistorySection = () => {
  const [visibleEvents, setVisibleEvents] = useState(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleEvents(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll('.timeline-item');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen section-bg py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/8828591/pexels-photo-8828591.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 dark-overlay"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="section-title-dark text-6xl md:text-7xl font-bold text-white mb-8 font-serif text-shadow-dark text-glow">
            Our Glorious History
          </h2>
          <p className="text-2xl text-green-300 max-w-3xl mx-auto text-shadow-dark">
            From the dreams of freedom to the reality of an independent, sovereign nation
          </p>
          <div className="mt-8 w-32 h-1 bg-gradient-to-r from-green-500 to-yellow-500 mx-auto rounded"></div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-500 via-yellow-500 to-green-600 shadow-lg"></div>

          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            const isVisible = visibleEvents.has(index);
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`timeline-item relative mb-20 ${isLeft ? 'text-right pr-12' : 'text-left pl-12'}`}
                data-index={index}
              >
                {/* Timeline node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-green-600 to-green-800 rounded-full flex items-center justify-center shadow-2xl z-20 border-4 border-yellow-500">
                  <Icon className="text-white" size={28} />
                </div>

                {/* Content */}
                <div className={`${isLeft ? 'ml-auto' : 'mr-auto'} max-w-lg`}>
                  <div 
                    className={`backdrop-blur-dark rounded-xl shadow-2xl p-8 transform transition-all duration-1000 border border-green-600/30 ${
                      isVisible 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-20'
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* Background image overlay */}
                    <div 
                      className="absolute inset-0 rounded-xl opacity-20"
                      style={{
                        backgroundImage: `url('${event.image}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    
                    <div className="relative z-10">
                      <div className="flex items-center mb-4">
                        <Calendar className="text-yellow-400 mr-3" size={24} />
                        <span className="text-3xl font-bold text-white text-shadow-dark">{event.year}</span>
                      </div>
                      <h3 className="text-2xl font-semibold text-green-300 mb-4 text-shadow-dark">{event.title}</h3>
                      <p className="text-gray-200 leading-relaxed text-shadow-dark">{event.description}</p>
                      
                      {/* Decorative elements */}
                      <div className="mt-6 flex justify-between items-center">
                        <div className="flex space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                              style={{ animationDelay: `${i * 0.2}s` }}
                            />
                          ))}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.theme === 'golden' ? 'bg-yellow-600 text-yellow-100' :
                          event.theme === 'war' ? 'bg-red-600 text-red-100' :
                          event.theme === 'nuclear' ? 'bg-orange-600 text-orange-100' :
                          'bg-green-600 text-green-100'
                        }`}>
                          {event.theme}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing message */}
        <div className="text-center mt-20 backdrop-blur-dark rounded-xl p-10 max-w-4xl mx-auto border border-green-600/30">
          <h3 className="text-3xl font-bold text-white mb-4 text-shadow-dark">78 Years of Resilience</h3>
          <p className="text-green-200 text-lg text-shadow-dark">
            Through challenges and triumphs, Pakistan has emerged stronger, more united, and more determined 
            to build a prosperous future for all its citizens.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;