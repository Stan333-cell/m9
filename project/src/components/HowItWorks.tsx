import { Phone, Calendar, Car, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Phone className="w-12 h-12" />,
      number: '01',
      title: 'Spune-ne ce ai nevoie',
      description: 'Îți ascultăm dorințele și găsim soluția perfectă pentru mașina ta.'
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      number: '02',
      title: 'Alege când și unde',
      description: 'Setează data, ora și locul care îți convine. Noi ne deplasăm direct la tine, acasă sau la birou.'
    },
    {
      icon: <Car className="w-12 h-12" />,
      number: '03',
      title: 'Relaxează-te',
      description: 'În timp ce noi transformăm mașina ta, tu te poți ocupa de treburile tale sau poți să te relaxezi.'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      number: '04',
      title: 'Bucură-te de rezultat',
      description: 'Mașina ta strălucește ca nouă! Calitate impecabilă și satisfacție garantată.'
    }
  ];

  return (
    <section id="how-it-works" className="relative py-32 bg-gradient-to-b from-black to-zinc-950 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A961]/20 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C9A961]/10 rounded-full filter blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Cum <span className="text-[#C9A961]">Funcționează?</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Proces simplu și transparent. În 4 pași simpli, mașina ta va arăta impecabil.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-black p-8 rounded-xl border border-[#C9A961]/20 hover:border-[#C9A961]/60 transition-all duration-300 hover:transform hover:-translate-y-3 card-shadow hover:card-shadow-hover group"
            >
              <div className="absolute -top-6 -right-6 text-7xl font-bold text-[#C9A961]/5 group-hover:text-[#C9A961]/10 transition-colors duration-300">
                {step.number}
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />

              <div className="relative z-10">
                <div className="text-[#C9A961] mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  {step.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#C9A961] transition-colors duration-300">{step.title}</h3>

                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#C9A961]/30 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block bg-gradient-to-r from-[#C9A961]/10 via-[#C9A961]/5 to-transparent border border-[#C9A961]/30 rounded-xl px-10 py-8 card-shadow hover:card-shadow-hover transition-all duration-300">
            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-[#C9A961] font-bold">Scapi de drumuri și cozi</span>, noi venim la tine!{' '}
              <span className="text-white font-semibold">Rapid, comod și fără stres.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
