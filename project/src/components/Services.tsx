import React, { useState, useEffect } from 'react';
import { Paintbrush, Hammer, Sparkles, Settings, Zap, Car, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollFadeIn from './ScrollFadeIn';

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const services = [
    {
      icon: Paintbrush,
      title: 'Vopsitorie Auto',
      description: 'Vopsire completă sau parțială cu materiale premium. Rezultate de calitate profesională cu finisaj impecabil și durabilitate garantată.',
      startingPrice: '800'
    },
    {
      icon: Hammer,
      title: 'Tinichigerie',
      description: 'Reparații caroserie, îndreptare tabla, sudură și restaurare. Echipament modern pentru rezultate perfecte și precizie maximă.',
      startingPrice: '300'
    },
    {
      icon: Sparkles,
      title: 'Polish & Detailing',
      description: 'Servicii complete de polish, ceruire și detailing interior/exterior pentru un aspect ca nou și protecție de lungă durată.',
      startingPrice: '150'
    },
    {
      icon: Settings,
      title: 'Service Mecanic',
      description: 'Diagnosticare și reparații mecanice complete. Întreținere preventivă și reparații de urgență cu echipament profesional.',
      startingPrice: '100'
    },
    {
      icon: Zap,
      title: 'Vulcanizare',
      description: 'Repararea și montarea anvelope. Echilibrare și geometrie roți pentru o conducere sigură și confortabilă.',
      startingPrice: '50'
    },
    {
      icon: Car,
      title: 'Consultanță Auto',
      description: 'Evaluare stare tehnică, consultanță pentru achiziții și estimări pentru asigurări. Expertiză profesională și sfaturi de încredere.',
      startingPrice: '80'
    },
  ];

  const cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
  const totalSlides = Math.ceil(services.length / cardsPerView);

  useEffect(() => {
    const updateCardsPerView = () => {
      const newCardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      // Reset to first slide when changing view
      if (newCardsPerView !== cardsPerView) {
        setCurrentSlide(0);
      }
    };

    window.addEventListener('resize', updateCardsPerView);
    
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', updateCardsPerView);
    };
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section id="servicii" className="py-12 sm:py-16 lg:py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-base sm:text-lg text-[#333333] max-w-3xl mx-auto px-4">
              Oferim o gamă completă de servicii auto profesionale, 
              folosind tehnologie modernă și materiale de cea mai bună calitate.
            </p>
          </div>
        </ScrollFadeIn>

        {/* Carousel Container */}
        <ScrollFadeIn delay={200}>
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 sm:-translate-x-4 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:bg-[#12c0db]"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 sm:translate-x-4 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:bg-[#12c0db]"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
            </button>

            {/* Cards Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-2 sm:px-4">
                      {services
                        .slice(slideIndex * (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1), (slideIndex + 1) * (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1))
                        .map((service, cardIndex) => {
                          const IconComponent = service.icon;
                          const actualIndex = slideIndex * (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1) + cardIndex;
                          return (
                            <div
                              key={actualIndex}
                              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-transparent hover:border-[#12c0db] overflow-hidden"
                            >
                              {/* Card Content */}
                              <div className="p-4 sm:p-6 lg:p-8 text-center h-full flex flex-col">
                                {/* Icon */}
                                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-[#12c0db] bg-opacity-10 rounded-full mb-4 sm:mb-6 mx-auto group-hover:bg-[#12c0db] group-hover:bg-opacity-100 transition-all duration-300">
                                  <IconComponent className="h-8 w-8 sm:h-10 sm:w-10 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                                </div>
                                
                                {/* Title */}
                                <h3 className="text-lg sm:text-xl font-semibold text-[#1A1A1A] mb-3 sm:mb-4">
                                  {service.title}
                                </h3>
                                
                                {/* Description */}
                                <p className="text-sm sm:text-base text-[#333333] leading-relaxed flex-grow mb-4 sm:mb-6">
                                  {service.description}
                                </p>
                                
                                {/* Price */}
                                <div className="mb-4 sm:mb-6">
                                  <div className="text-xl sm:text-2xl font-bold text-[#12c0db] mb-1">
                                    de la {service.startingPrice} lei
                                  </div>
                                  <div className="text-sm text-[#666666]">
                                    *Prețul final depinde de complexitatea lucrării
                                  </div>
                                </div>
                                
                                {/* CTA Button */}
                                <button
                                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                  className="bg-[#12c0db] bg-opacity-10 text-[#12c0db] px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-[#12c0db] hover:text-white transition-all duration-300 font-medium group-hover:bg-[#12c0db] group-hover:text-white text-sm sm:text-base"
                                >
                                  Află Mai Multe
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index 
                      ? 'bg-[#12c0db] w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </ScrollFadeIn>

        {/* Main CTA */}
        <ScrollFadeIn delay={400}>
          <div className="text-center mt-8 sm:mt-12 px-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#12c0db] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-[#0ea5be] transition-all duration-300 font-semibold shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Solicită o Ofertă Personalizată
            </button>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
};

export default Services;