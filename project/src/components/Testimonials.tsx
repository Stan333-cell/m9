import { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Alexandru Popescu',
      location: 'București',
      rating: 5,
      text: 'Servicii excepționale! Au venit la birou și au făcut mașina să arate ca nouă. Atenția la detalii este impresionantă. Recomand cu încredere!',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Maria Ionescu',
      location: 'Ilfov',
      rating: 5,
      text: 'Cea mai bună experiență de detailing pe care am avut-o. Produsele folosite sunt premium și se vede diferența. Profesioniști adevărați!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Andrei Dumitrescu',
      location: 'București',
      rating: 5,
      text: 'M-am săturat de cozile de la spălătoriile clasice. MF Mobile Detailing a fost soluția perfectă - vin la tine acasă și fac o treabă impecabilă!',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-32 bg-gradient-to-b from-zinc-900 via-black to-zinc-950 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(201, 169, 97, 0.1) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }} />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ce Spun
            <span className="bg-gradient-to-r from-[#C9A961] to-[#B89951] bg-clip-text text-transparent"> Clienții Noștri</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Nu lua doar cuvântul nostru. Iată ce spun clienții mulțumiți despre munca noastră.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`bg-black/50 rounded-2xl p-8 card-shadow hover:card-shadow-hover border border-[#C9A961]/20 transition-all duration-1000 transform hover:scale-105 hover:-translate-y-2 hover:border-[#C9A961]/60 group ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
              <div className="flex items-center mb-6 relative z-10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-[#C9A961]/30 group-hover:border-[#C9A961]/60 transition-all duration-300"
                />
                <div>
                  <h4 className="font-bold text-white group-hover:text-[#C9A961] transition-colors duration-300">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#C9A961] fill-current" />
                ))}
              </div>

              <div className="relative z-10">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-[#C9A961] opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                <p className="text-gray-300 leading-relaxed italic pl-6 group-hover:text-gray-200 transition-colors duration-300">
                  "{testimonial.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="inline-flex items-center bg-black/50 rounded-2xl px-6 py-4 card-shadow hover:card-shadow-hover border border-[#C9A961]/20 hover:border-[#C9A961]/40 transition-all duration-300">
            <div className="flex items-center mr-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-6 h-6 mr-2"
              />
              <span className="font-semibold text-white">Recenzii Google</span>
            </div>
            <div className="flex items-center">
              <div className="flex mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#C9A961] fill-current" />
                ))}
              </div>
              <span className="font-bold text-white">5.0</span>
              <span className="text-gray-400 ml-1">(50+ recenzii)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
