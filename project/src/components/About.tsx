import React from 'react';
import { CheckCircle, Users, Trophy, Clock } from 'lucide-react';
import ScrollFadeIn from './ScrollFadeIn';

const About = () => {
  const features = [
    'Materiale premium de la furnizori de renume',
    'Echipament modern și tehnologie avansată',
    'Personal calificat cu experiență vastă',
    'Calitate garantată și service post-vânzare'
  ];

  const stats = [
    { icon: Users, number: '500+', label: 'Clienți Mulțumiți' },
    { icon: Trophy, number: '5+', label: 'Ani Experiență' },
    { icon: Clock, number: '24h', label: 'Timp de Răspuns' },
  ];

  return (
    <section id="despre" className="py-12 sm:py-16 lg:py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Text */}
          <div>
            <ScrollFadeIn delay={100} direction="left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 sm:mb-8 text-center lg:text-left">
                Despre AVG GARAGE
              </h2>
            </ScrollFadeIn>
            
            <ScrollFadeIn delay={200} direction="left">
              <p className="text-base sm:text-lg text-[#333333] mb-4 sm:mb-6 leading-relaxed">
                AVG GARAGE este atelierul auto de încredere din Cristești, Iași, 
                specializat în servicii complete de vopsitorie, tinichigerie și reparații auto. 
                Ne dedicăm să oferim rezultate excepționale pentru fiecare vehicul.
              </p>
            </ScrollFadeIn>

            <ScrollFadeIn delay={300} direction="left">
              <p className="text-sm sm:text-base text-[#333333] mb-6 sm:mb-8 leading-relaxed">
                Cu o echipă de specialiști experimentați și echipament de ultimă generație, 
                garantăm calitatea și durabilitatea lucrărilor noastre. Fiecare proiect 
                este tratat cu atenție deosebită, de la diagnosticare până la finalizare.
              </p>
            </ScrollFadeIn>

            <ScrollFadeIn delay={400} direction="left">
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-[#12c0db] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-[#333333]">{feature}</span>
                  </div>
                ))}
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn delay={500} direction="left">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="flex justify-center mb-2">
                        <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-[#12c0db]" />
                      </div>
                      <div className="text-lg sm:text-2xl font-bold text-[#1A1A1A]">{stat.number}</div>
                      <div className="text-xs sm:text-sm text-[#333333]">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </ScrollFadeIn>
          </div>

          {/* Right Column - Image */}
          <div className="relative order-first lg:order-last">
            <ScrollFadeIn delay={200} direction="right">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="images/why.jpg"
                  alt="Atelier AVG GARAGE"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
            </ScrollFadeIn>
            
            <ScrollFadeIn delay={600} direction="right">
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-4 sm:p-6 rounded-xl shadow-xl border border-gray-100 max-w-[200px] sm:max-w-none">
                <div className="flex items-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#12c0db] rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                    <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1A1A1A] text-sm sm:text-base">Calitate Premium</div>
                    <div className="text-xs sm:text-sm text-[#333333]">Rezultate garantate</div>
                  </div>
                </div>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;