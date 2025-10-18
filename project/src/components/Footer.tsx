import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="/514224657_17843143743528264_2680704793100117842_n.jpg"
              alt="MF Detailing Mobile"
              className="h-20 w-auto mb-6"
            />
            <p className="text-gray-400 leading-relaxed mb-6">
              Servicii premium de mobile detailing în București și împrejurimi. Aducem strălucirea mașinii tale direct la tine.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black border border-[#C9A961]/20 rounded-full flex items-center justify-center text-[#C9A961] hover:bg-[#C9A961] hover:text-black transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#C9A961]/30"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-black border border-[#C9A961]/20 rounded-full flex items-center justify-center text-[#C9A961] hover:bg-[#C9A961] hover:text-black transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#C9A961]/30"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Link-uri Rapide</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Gallery', 'Pricing', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-gray-400 hover:text-[#C9A961] transition-all duration-200 relative group"
                  >
                    <span>{link}</span>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C9A961] group-hover:w-full transition-all duration-300"></div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Servicii Principale</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Spălare Exterioară</li>
              <li>Curățare Interioară</li>
              <li>Tratament Piele</li>
              <li>Injecție-Extracție</li>
              <li>Polish Caroserie</li>
              <li>Ceramic Coating</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-[#C9A961] mr-3 flex-shrink-0 mt-1" />
                <div>
                  <a href="tel:0770434921" className="text-gray-400 hover:text-[#C9A961] transition-colors duration-200">
                    0770 434 921
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-[#C9A961] mr-3 flex-shrink-0 mt-1" />
                <div>
                  <a href="mailto:contact@mfdetailing.ro" className="text-gray-400 hover:text-[#C9A961] transition-colors duration-200">
                    contact@mfdetailing.ro
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-[#C9A961] mr-3 flex-shrink-0 mt-1" />
                <div className="text-gray-400">
                  București, Ilfov<br />& Împrejurimi
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C9A961]/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} MF Mobile Detailing București. Toate drepturile rezervate.
            </p>
            <div className="flex space-x-6 text-sm">
              <button className="text-gray-500 hover:text-[#C9A961] transition-colors duration-200">
                Politică Confidențialitate
              </button>
              <button className="text-gray-500 hover:text-[#C9A961] transition-colors duration-200">
                Termeni & Condiții
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
