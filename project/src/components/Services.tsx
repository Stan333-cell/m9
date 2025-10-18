import { Car, Sparkles, Shield, Wrench, Zap, Palette } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Car,
      title: 'DETAILING AUTO',
      subtitle: 'Exterior & Interior',
      description: 'Spălare profesională, degresare, aplicare ceară de protecție',
      image: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Shield,
      title: 'PROTECȚIE CERAMICĂ',
      subtitle: 'Coating Premium',
      description: 'Protecție CARLEXX certificată, durabilitate 2-5 ani',
      image: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Sparkles,
      title: 'POLISH AUTO',
      subtitle: 'Corecție Lac & Luciu',
      description: 'Polish profesional pentru eliminarea zgârieturilor fine și redarea luciului original al vopselei',
      image: 'https://images.pexels.com/photos/5996999/pexels-photo-5996999.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Palette,
      title: 'RECONDIȚIONARE FARURI',
      subtitle: 'Protecție & Claritate',
      description: 'Polish în 1–3 pași pentru eliminarea zgârieturilor și oxidării',
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Wrench,
      title: 'RETAPIȚARE PLAFOANE',
      subtitle: 'Interior Premium',
      description: 'Recondiționare plafon cu materiale de calitate superioară',
      image: 'https://images.pexels.com/photos/7144195/pexels-photo-7144195.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      icon: Zap,
      title: 'STELUTE',
      subtitle: 'Iluminare Ambient',
      description: 'Instalare steluțe LED pentru un efect premium de tip "sky roof"',
      image: 'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const handleBookService = (serviceName: string) => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      alert(`Numărul de telefon a fost copiat pentru ${serviceName}!`);
    }
  };

  return (
    <section id="services" className="relative py-32 bg-gradient-to-br from-black via-zinc-950 to-black overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(201, 169, 97, 0.1) 2px, rgba(201, 169, 97, 0.1) 4px)`,
        }} />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 px-4 text-white">
            Serviciile <span className="text-[#C9A961]">Noastre</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl mx-auto mt-6 px-4 leading-relaxed">
            Oferim servicii complete de detailing auto pentru a-ți restabili mașina la standardele unui showroom
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="relative h-48 sm:h-56 md:h-64 lg:h-72 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer card-shadow hover:card-shadow-hover transition-all duration-700 hover:scale-105 hover:-translate-y-2"
                onClick={() => handleBookService(service.title)}
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 group-hover:from-black/70 group-hover:via-black/30 group-hover:to-black/10 transition-all duration-500"></div>
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#C9A961]/20 backdrop-blur-sm rounded-full">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#C9A961]" />
                    </div>
                  </div>

                  <div className="mb-2">
                    <h3 className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-medium text-[#C9A961] text-sm sm:text-base lg:text-lg">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-[#C9A961] font-medium text-xs sm:text-sm">
                      Află Mai Multe
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C9A961]/60 rounded-xl sm:rounded-2xl transition-all duration-300 group-hover:glow-gold"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
