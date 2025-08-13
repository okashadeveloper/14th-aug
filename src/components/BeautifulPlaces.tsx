import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Mountain, Camera, Star, Eye, Heart } from 'lucide-react';

const places = [
  {
    name: 'Hunza Valley',
    location: 'Gilgit-Baltistan',
    description: 'A breathtaking valley surrounded by towering peaks including Rakaposhi and Ultar Sar. Known for its stunning landscapes, crystal-clear lakes, and the legendary longevity of its people.',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Mountain,
    category: 'Natural Wonder'
  },
  {
    name: 'Badshahi Mosque',
    location: 'Lahore, Punjab',
    description: 'One of the largest mosques in the world and a masterpiece of Mughal architecture. Built in 1673 by Emperor Aurangzeb, it stands as a testament to Islamic architectural brilliance.',
    image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Star,
    category: 'Historical Monument'
  },
  {
    name: 'Minar-e-Pakistan',
    location: 'Lahore, Punjab',
    description: 'A symbol of Pakistan\'s independence, built at the historic site where the Pakistan Resolution was passed on March 23, 1940. This towering monument represents our journey to freedom.',
    image: 'https://images.pexels.com/photos/2219118/pexels-photo-2219118.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Star,
    category: 'National Symbol'
  },
  {
    name: 'Skardu Valley',
    location: 'Gilgit-Baltistan',
    description: 'Gateway to some of the world\'s highest peaks, including K2. Home to mesmerizing lakes like Shangrila and Satpara, surrounded by dramatic mountain landscapes.',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Mountain,
    category: 'Adventure Destination'
  },
  {
    name: 'Faisal Mosque',
    location: 'Islamabad',
    description: 'The largest mosque in Pakistan and South Asia, featuring contemporary Islamic architecture. Designed by Turkish architect Vedat Dalokay, it\'s a modern marvel of Islamic design.',
    image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Star,
    category: 'Modern Architecture'
  },
  {
    name: 'Neelum Valley',
    location: 'Azad Kashmir',
    description: 'A paradise on earth with pristine rivers, lush green valleys, and snow-capped mountains. The valley offers breathtaking views and is perfect for nature lovers.',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Mountain,
    category: 'Natural Paradise'
  },
  {
    name: 'Mohenjo-daro',
    location: 'Sindh',
    description: 'One of the world\'s earliest urban settlements and a UNESCO World Heritage Site. This ancient Indus Valley civilization site showcases Pakistan\'s rich archaeological heritage.',
    image: 'https://images.pexels.com/photos/8828591/pexels-photo-8828591.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Eye,
    category: 'Ancient Civilization'
  },
  {
    name: 'Deosai Plains',
    location: 'Gilgit-Baltistan',
    description: 'Known as the "Land of Giants," this high-altitude plateau is one of the highest plateaus in the world. Home to diverse wildlife including the Himalayan brown bear.',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    icon: Mountain,
    category: 'Wildlife Sanctuary'
  }
];

const BeautifulPlaces = () => {
  const [visiblePlaces, setVisiblePlaces] = useState(new Set());
  const [currentBg, setCurrentBg] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisiblePlaces(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.place-card');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Change background image every 8 seconds
    const interval = setInterval(() => {
      setCurrentBg(prev => (prev + 1) % places.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen section-bg py-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('${places[currentBg].image}')`,
        transition: 'background-image 2s ease-in-out',
        transform: `translateY(${scrollY * 0.2}px)`,
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 dark-overlay"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="section-title-dark text-6xl md:text-7xl font-bold text-white mb-8 font-serif text-shadow-dark text-glow">
            Beautiful Pakistan
          </h2>
          <p className="text-2xl text-green-300 max-w-4xl mx-auto text-shadow-dark">
            Discover the breathtaking landscapes, architectural wonders, and natural beauty 
            that make Pakistan a jewel of South Asia
          </p>
          <div className="mt-8 flex justify-center">
            <Camera className="text-green-400" size={40} />
          </div>
        </div>

        {/* Places Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-8xl mx-auto">
          {places.map((place, index) => {
            const Icon = place.icon;
            const isVisible = visiblePlaces.has(index);

            return (
              <div
                key={index}
                className={`place-card group cursor-pointer transform transition-all duration-1000 hover:scale-110 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-30'
                }`}
                data-index={index}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="backdrop-blur-dark rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-green-600/30 group-hover:border-green-400/60">
                  {/* Image container with parallax effect */}
                  <div className="relative h-72 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform transition-transform duration-700 group-hover:scale-125"
                      style={{
                        backgroundImage: `url('${place.image}')`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    
                    {/* Icon overlay */}
                    <div className="absolute top-4 right-4 bg-green-700/80 p-3 rounded-full opacity-90 group-hover:bg-green-600/90 transition-colors">
                      <Icon className="text-white" size={24} />
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-full text-xs font-medium text-green-300 backdrop-blur-sm">
                      {place.category}
                    </div>

                    {/* Location badge */}
                    <div className="absolute bottom-4 left-4 bg-white/10 px-3 py-2 rounded-full text-sm font-medium text-white flex items-center backdrop-blur-sm">
                      <MapPin size={16} className="mr-2" />
                      {place.location}
                    </div>

                    {/* Floating particles */}
                    <div className="absolute inset-0 opacity-60">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className="sparkle-dark"
                          style={{
                            left: `${20 + i * 25}%`,
                            top: `${15 + i * 20}%`,
                            width: '8px',
                            height: '8px',
                            animationDelay: `${i * 0.7}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors text-shadow-dark">
                      {place.name}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4 text-shadow-dark">
                      {place.description}
                    </p>
                    
                    {/* Decorative elements */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className="text-yellow-400 fill-current"
                          />
                        ))}
                      </div>
                      <div className="flex items-center text-xs text-green-400 font-medium bg-green-900/30 px-3 py-1 rounded-full">
                        <Heart size={12} className="mr-1 fill-current" />
                        Must Visit
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="text-center mt-20">
          <div className="backdrop-blur-dark rounded-xl p-10 max-w-5xl mx-auto border border-green-600/30">
            <h3 className="text-3xl font-bold text-white mb-6 text-shadow-dark">Explore Pakistan's Magnificent Beauty</h3>
            <p className="text-green-200 mb-8 text-lg text-shadow-dark">
              From the towering peaks of the Karakoram to the ancient ruins of the Indus Valley, 
              from the architectural marvels of the Mughal era to the pristine valleys of Kashmir - 
              Pakistan offers an incredible journey through time and nature.
            </p>
            <button className="pulse-glow-dark bg-gradient-to-r from-green-700 to-green-800 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-110 border-2 border-green-600">
              Plan Your Pakistani Adventure
            </button>
            
            {/* Statistics */}
            <div className="grid md:grid-cols-4 gap-6 mt-10">
              <div className="text-center">
                <div className="text-2xl font-bold text-white text-glow">5</div>
                <div className="text-green-300 text-sm">UNESCO Sites</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white text-glow">8000m+</div>
                <div className="text-green-300 text-sm">Peak Heights</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white text-glow">5000+</div>
                <div className="text-green-300 text-sm">Years History</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white text-glow">∞</div>
                <div className="text-green-300 text-sm">Natural Beauty</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeautifulPlaces;