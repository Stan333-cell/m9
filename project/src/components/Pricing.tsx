import { Check } from 'lucide-react';

export default function Pricing() {

  const packages = [
    {
      name: 'Pachet Basic',
      price: '150',
      popular: false,
      features: [
        'Spălare exterioară completă',
        'Spumare activă profesională',
        'Uscare și protecție caroserie',
        'Degresare jante',
        'Luciu anvelope',
        'Aspirare interioară rapidă'
      ]
    },
    {
      name: 'Pachet Premium',
      price: '280',
      popular: true,
      features: [
        'Tot din pachetul Basic',
        'Curățare interioară completă',
        'Hidratare bord și plastice',
        'Dressing chedere și presuri',
        'Curățare geamuri interior/exterior',
        'Tratament piele premium',
        'Curățare praguri'
      ]
    },
    {
      name: 'Pachet Ultimate',
      price: '450',
      popular: false,
      features: [
        'Tot din pachetul Premium',
        'Injecție-extracție scaune',
        'Curățare profundă mochete',
        'Curățare compartiment motor',
        'Polish ușor caroserie',
        'Alimentare lichid parbriz',
        'Îndepărtare pete profesională',
        'Dezinfectare interior cu ozon'
      ]
    }
  ];

  return (
    <section id="pricing" className="relative py-32 bg-gradient-to-br from-black via-zinc-950 to-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Pachete & <span className="text-[#C9A961]">Prețuri</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Alege pachetul perfect pentru nevoile mașinii tale. Toate prețurile includ servicii mobile.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-500 cursor-pointer ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#C9A961]/20 via-[#C9A961]/10 to-black border-2 border-[#C9A961] transform md:scale-105 glow-gold-strong hover:scale-110 hover:glow-gold-strong'
                  : 'bg-black border border-[#C9A961]/20 hover:border-[#C9A961]/60 hover:transform hover:scale-105 card-shadow hover:card-shadow-hover'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-[#C9A961] text-black px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide glow-gold animate-pulse">
                    Cel Mai Popular
                  </span>
                </div>
              )}

              {pkg.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/10 via-transparent to-transparent rounded-2xl pointer-events-none" />
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-5xl font-bold text-[#C9A961]">{pkg.price}</span>
                  <span className="text-gray-400 ml-2">Lei</span>
                </div>
                <p className="text-gray-500 text-sm">începând de la</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-300">
                    <Check className="w-5 h-5 text-[#C9A961] mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:0770434921"
                className={`block w-full text-center py-4 rounded-lg font-bold transition-all duration-300 relative overflow-hidden group ${
                  pkg.popular
                    ? 'bg-[#C9A961] text-black hover:bg-[#B89951] transform hover:scale-105 glow-gold hover:glow-gold-strong'
                    : 'bg-zinc-900 text-[#C9A961] border border-[#C9A961]/30 hover:bg-[#C9A961] hover:text-black hover:shadow-lg hover:shadow-[#C9A961]/30'
                }`}
              >
                <span className="relative z-10">Rezervă Acum</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center max-w-3xl mx-auto">
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Fiecare mașină este unică. Îți oferim un plan de îngrijire complet personalizat, adaptat nevoilor tale.
          </p>
          <a
            href="tel:0770434921"
            className="inline-block bg-[#C9A961] text-black px-10 py-5 rounded-lg font-bold text-lg hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 glow-gold hover:glow-gold-strong relative overflow-hidden group"
          >
            <span className="relative z-10">Contactează-ne</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </a>
        </div>
      </div>
    </section>
  );
}
