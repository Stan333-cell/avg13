import React from 'react';
import { MapPin, Navigation, Clock, Phone, Car, Shield, Zap, Users } from 'lucide-react';
import ScrollFadeIn from './ScrollFadeIn';

const ServiceArea = () => {
  const benefits = [
    {
      icon: Car,
      title: 'Transport Gratuit',
      description: 'Ridicare și livrare gratuită în raza de 15 km'
    },
    {
      icon: Shield,
      title: 'Asigurare Completă',
      description: 'Vehiculul tău este asigurat pe toată durata lucrărilor'
    },
    {
      icon: Zap,
      title: 'Intervenție Rapidă',
      description: 'Răspundem în maxim 2 ore la solicitări'
    },
    {
      icon: Users,
      title: 'Echipă Mobilă',
      description: 'Pentru urgențe, venim la tine acasă'
    }
  ];

  return (
    <section id="service-area" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollFadeIn delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              Zona de Servicii
            </h2>
            <p className="text-base sm:text-lg text-[#333333] max-w-3xl mx-auto px-4">
              Deservim întreaga zonă metropolitană Iași cu servicii complete de transport și intervenție rapidă. 
              Localizează-ne ușor și beneficiază de avantajele noastre exclusive.
            </p>
          </div>
        </ScrollFadeIn>

        {/* Map Section - Now on top */}
        <ScrollFadeIn delay={200}>
          <div className="mb-12 sm:mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="h-64 sm:h-80 md:h-96 lg:h-[500px] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d21662.89558839502!2d26.54065127199486!3d47.258402730791474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88eb99245a5d58c3%3A0x6e14a20b519f734c!2sAVG%20GARAGE!5e0!3m2!1sen!2sro!4v1754493790115!5m2!1sen!2sro"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="AVG GARAGE Location"
                ></iframe>
                
                {/* Map Overlay Info */}
                <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-white p-3 sm:p-4 rounded-lg shadow-lg max-w-[200px] sm:max-w-xs">
                  <div className="flex items-center mb-2">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#12c0db] mr-2" />
                    <span className="font-semibold text-[#1A1A1A] text-sm sm:text-base">AVG GARAGE</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#333333] mb-2">
                    Strada Principală, Nr. 123<br />
                    Cristești, Iași
                  </p>
                  <button
                    onClick={() => window.open('https://maps.google.com/?q=Cristești,Iași', '_blank')}
                    className="text-[#12c0db] hover:text-[#0ea5be] font-medium text-xs sm:text-sm flex items-center"
                  >
                    <Navigation className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Obține Direcții
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollFadeIn>

        {/* Contact and Service Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Information */}
          <ScrollFadeIn delay={300} direction="left">
            <div className="bg-[#F8F9FA] p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4 sm:mb-6">
                Informații Contact
              </h3>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-[#12c0db] mr-3 sm:mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A] mb-1 text-sm sm:text-base">Adresa Completă</h4>
                    <p className="text-[#333333] text-sm sm:text-base">
                      Strada Principală, Nr. 123<br />
                      Cristești, Iași 707055, România
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-[#12c0db] mr-3 sm:mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A] mb-1 text-sm sm:text-base">Telefon</h4>
                    <a 
                      href="tel:+40750123456" 
                      className="text-[#333333] hover:text-[#12c0db] transition-colors duration-200 text-sm sm:text-base"
                    >
                      +40 750 123 456
                    </a>
                    <p className="text-xs sm:text-sm text-[#666666] mt-1">
                      Disponibil 24/7 pentru urgențe
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-[#12c0db] mr-3 sm:mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A] mb-1 text-sm sm:text-base">Program de Lucru</h4>
                    <div className="text-[#333333] space-y-1 text-sm sm:text-base">
                      <div className="flex justify-between">
                        <span>Luni - Vineri:</span>
                        <span className="font-medium">08:00 - 18:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sâmbătă:</span>
                        <span className="font-medium">08:00 - 14:00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duminică:</span>
                        <span className="text-red-500 font-medium">Închis</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollFadeIn>

          {/* Service Benefits */}
          <ScrollFadeIn delay={300} direction="right">
            <div className="bg-[#F8F9FA] p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4 sm:mb-6">
                Avantajele Noastre
              </h3>
              
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#12c0db] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                        <IconComponent className="h-6 w-6 sm:h-8 sm:w-8 text-[#12c0db]" />
                      </div>
                      <h4 className="font-semibold text-[#1A1A1A] mb-1 sm:mb-2 text-sm sm:text-base">
                        {benefit.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#333333]">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollFadeIn>
        </div>

      </div>
    </section>
  );
};

export default ServiceArea;