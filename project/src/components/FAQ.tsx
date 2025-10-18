import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: 'Cât durează un serviciu complet de detailing?',
      answer: 'Durata depinde de pachetul ales și starea vehiculului. Un pachet Basic durează aproximativ 1-2 ore, pachetul Premium 2-3 ore, iar pachetul Ultimate poate dura 4-5 ore. Suntem meticuși și nu grăbim procesul pentru a asigura cele mai bune rezultate.'
    },
    {
      question: 'Oferim servicii mobile în toată București?',
      answer: 'Da! Ne deplasăm în București, Ilfov și împrejurimi. Venim direct la tine acasă, la birou sau orice altă locație convenabilă. Nu mai trebuie să pierzi timpul la cozi la spălătorii auto clasice.'
    },
    {
      question: 'Puteți îndepărta zgârieturile de pe mașină?',
      answer: 'Depinde de adâncimea zgârieturilor. Zgârieturile superficiale și swirl marks pot fi îndepărtate prin polish profesional. Pentru zgârieturile mai adânci care pătrund în primer sau metal, este nevoie de vopsire profesională. Evaluăm fiecare caz și oferim recomandări oneste.'
    },
    {
      question: 'Ce produse folosiți pentru serviciile de detailing?',
      answer: 'Folosim exclusiv produse profesionale premium de la branduri internaționale recunoscute în industrie. Toate produsele sunt eco-friendly, sigure pentru caroserie, plastic, piele și alte suprafețe delicate. Nu folosim produse agresive sau substanțe chimice dăunătoare.'
    },
    {
      question: 'Oferiți garanție pentru serviciile prestate?',
      answer: 'Da! Oferim garanție de satisfacție 100%. Dacă nu ești mulțumit de rezultat, revenim și corectăm orice problemă gratuit. Calitatea serviciilor noastre și satisfacția clientului sunt prioritățile noastre principale.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-32 bg-gradient-to-br from-black via-zinc-950 to-black overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-[#C9A961]/10 rounded-full filter blur-[150px]" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Întrebări <span className="text-[#C9A961]">Frecvente</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Răspunsuri la cele mai comune întrebări despre serviciile noastre
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-black border border-[#C9A961]/20 rounded-xl overflow-hidden hover:border-[#C9A961]/60 transition-all duration-300 card-shadow hover:card-shadow-hover"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-950/50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-white pr-4 group-hover:text-[#C9A961] transition-colors duration-200">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-6 h-6 text-[#C9A961] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 border-t border-[#C9A961]/10">
                  <p className="text-gray-300 leading-relaxed pt-4">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-300 mb-6 text-lg">Mai ai întrebări?</p>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-[#C9A961] font-semibold hover:text-[#B89951] transition-all duration-200 inline-flex items-center text-lg group relative"
          >
            <span>Contactează-ne</span>
            <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-200">→</span>
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C9A961] scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
