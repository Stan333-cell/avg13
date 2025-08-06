import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Instagram, 
  Youtube,
  Wrench,
  ArrowRight
} from 'lucide-react';
import ScrollFadeIn from './ScrollFadeIn';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Acasă', id: 'hero' },
    { label: 'Despre Noi', id: 'despre' },
    { label: 'Servicii', id: 'servicii' },
    { label: 'Galerie', id: 'galerie' },
    { label: 'Testimoniale', id: 'testimoniale' },
    { label: 'FAQ', id: 'faq' },
  ];

  return (
    <footer id="contact" className="bg-gradient-to-br from-[#1A1A1A] via-gray-900 to-[#1A1A1A] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#1DBF73] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#1DBF73] rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-[#1DBF73] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Company Info - Larger section */}
          <ScrollFadeIn delay={100} direction="left">
            <div className="md:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#12c0db] rounded-xl flex items-center justify-center mr-3 sm:mr-4">
                  <Wrench className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <span className="text-xl sm:text-2xl font-bold">AVG GARAGE</span>
              </div>
              <p className="text-gray-300 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                Atelierul auto de încredere din Cristești, Iași. 
                Servicii premium de vopsitorie, tinichigerie și reparații auto 
                cu garanție și rezultate de excepție.
              </p>
              
              {/* Social Media */}
              <div className="mb-6 sm:mb-8">
                <h4 className="text-base sm:text-lg font-semibold mb-4 text-[#12c0db]">Urmărește-ne</h4>
                <div className="flex space-x-4">
                  <a
                    href="https://facebook.com/avggarage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 hover:bg-[#12c0db] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  >
                    <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>
                  <a
                    href="https://instagram.com/avggarage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 hover:bg-[#12c0db] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  >
                    <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>
                  <a
                    href="https://youtube.com/@avggarage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 hover:bg-[#12c0db] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  >
                    <Youtube className="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>
                </div>
              </div>

            {/* CTA */}
            </div>
          </ScrollFadeIn>

          {/* Quick Links */}
          <ScrollFadeIn delay={200}>
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-[#12c0db]">Navigare Rapidă</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-gray-300 hover:text-[#12c0db] transition-all duration-300 flex items-center group text-sm sm:text-base"
                    >
                      <ArrowRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollFadeIn>

          {/* Contact Info */}
          <ScrollFadeIn delay={300} direction="right">
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-[#12c0db]">Contact & Program</h3>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start group">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#12c0db] bg-opacity-20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 mt-1 group-hover:bg-[#12c0db] transition-all duration-300 flex-shrink-0">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="text-gray-300 text-sm sm:text-base">
                    <p className="font-medium">Strada Principală, Nr. 123</p>
                    <p>Cristești, Iași, România</p>
                  </div>
                </div>
                
                <div className="flex items-center group">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#12c0db] bg-opacity-20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover:bg-[#12c0db] transition-all duration-300 flex-shrink-0">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <a 
                    href="tel:+40750123456" 
                    className="text-gray-300 hover:text-[#12c0db] transition-colors duration-300 font-medium text-sm sm:text-base"
                  >
                    +40 750 123 456
                  </a>
                </div>
                
                <div className="flex items-center group">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#12c0db] bg-opacity-20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover:bg-[#12c0db] transition-all duration-300 flex-shrink-0">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <a 
                    href="mailto:contact@avggarage.ro" 
                    className="text-gray-300 hover:text-[#12c0db] transition-colors duration-300 text-sm sm:text-base"
                  >
                    contact@avggarage.ro
                  </a>
                </div>
                
                <div className="flex items-start group">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#12c0db] bg-opacity-20 rounded-lg flex items-center justify-center mr-3 sm:mr-4 mt-1 group-hover:bg-[#12c0db] transition-all duration-300 flex-shrink-0">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="text-gray-300 space-y-1 text-sm sm:text-base">
                    <div className="flex justify-between">
                      <span>Luni - Vineri:</span>
                      <span className="font-medium text-white ml-2 sm:ml-4">08:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sâmbătă:</span>
                      <span className="font-medium text-white ml-2 sm:ml-4">08:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duminică:</span>
                      <span className="text-red-400 font-medium ml-2 sm:ml-4">Închis</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        {/* Bottom Bar */}
        <ScrollFadeIn delay={400}>
          <div className="border-t border-gray-700 py-6 sm:py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 mb-4 md:mb-0 text-sm sm:text-base text-center md:text-left">
                © 2025 AVG GARAGE. Toate drepturile rezervate.
              </p>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-xs sm:text-sm text-gray-400 text-center">
                <button className="hover:text-[#12c0db] transition-colors duration-300">
                  Politica de Confidențialitate
                </button>
                <button className="hover:text-[#12c0db] transition-colors duration-300">
                  Termeni și Condiții
                </button>
              </div>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </footer>
  );
};

export default Footer;