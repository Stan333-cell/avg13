import React from 'react';
import { ArrowRight, Shield, Clock, Award } from 'lucide-react';
import ScrollFadeIn from './ScrollFadeIn';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
  {/* Background video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/videos/hero.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
      
      {/* Video overlay */}
      <div className="absolute inset-0 bg-black opacity-80"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8">
        <ScrollFadeIn delay={200} duration={800}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Redăm perfecțiunea<br />
            <span className="text-[#12c0db]">mașinii</span> tale.
          </h1>
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={400} duration={800}>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            Vopsitorie auto premium, reparații de caroserie, tehnologie de top. La AVG GARAGE, calitatea nu e o opțiune, e standardul.
          </p>
        </ScrollFadeIn>

        <ScrollFadeIn delay={600} duration={800}>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-4">
            <button
              onClick={() => scrollToSection('servicii')}
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#12c0db] text-[#12c0db] hover:bg-[#12c0db] hover:text-white transition-all duration-300 font-semibold rounded-lg flex items-center justify-center group text-sm sm:text-base"
            >
              Ofertă gratis
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-[#12c0db] text-white hover:bg-[#0ea5be] transition-all duration-300 font-semibold rounded-lg shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Vezi Servicii
            </button>
          </div>
        </ScrollFadeIn>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;