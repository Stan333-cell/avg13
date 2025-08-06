import React from 'react';
import { Award, Star, Users, Clock } from 'lucide-react';
import ScrollFadeIn from './ScrollFadeIn';

const WhyChoose = () => {
  const stats = [
    {
      icon: Award,
      number: '15+',
      label: 'Ani Experiență',
      description: 'Peste 15 ani în domeniul auto'
    },
    {
      icon: Star,
      number: '4.9',
      label: 'Rating Google',
      description: 'Evaluare excelentă de la clienți'
    },
    {
      icon: Users,
      number: '5000+',
      label: 'Mașini Reparate',
      description: 'Vehicule servite cu succes'
    },
    {
      icon: Clock,
      number: '24h',
      label: 'Serviciu Urgență',
      description: 'Disponibili pentru urgențe'
    }
  ];

  const reasons = [
    {
      title: 'Echipament Modern',
      description: 'Folosim tehnologia cea mai avansată pentru rezultate perfecte'
    },
    {
      title: 'Materiale Premium',
      description: 'Doar materiale de cea mai bună calitate de la furnizori de renume'
    },
    {
      title: 'Garanție Extinsă',
      description: 'Oferim garanție pentru toate lucrările efectuate'
    },
    {
      title: 'Prețuri Competitive',
      description: 'Raport calitate-preț excelent pentru toate serviciile'
    }
  ];

  return (
    <section id="why-choose" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              De Ce Să Ne Alegi?
            </h2>
            <p className="text-base sm:text-lg text-[#333333] max-w-3xl mx-auto px-4">
              Statisticile noastre vorbesc de la sine. Încrederea clienților și 
              rezultatele excepționale ne recomandă.
            </p>
          </div>
        </ScrollFadeIn>

        {/* Reasons Grid */}
        <ScrollFadeIn delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {reasons.map((reason, index) => (
              <div key={index} className="flex items-start p-4 sm:p-6 bg-[#F5F5F5] rounded-xl hover:shadow-lg transition-all duration-300">
                <div className="w-3 h-3 bg-[#12c0db] rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#1A1A1A] mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollFadeIn>

        {/* Stats Grid */}
        <ScrollFadeIn delay={400}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#12c0db] bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-[#12c0db] group-hover:bg-opacity-100 transition-all duration-300">
                      <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-[#12c0db] mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs sm:text-sm text-[#333333]">
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
};

export default WhyChoose;