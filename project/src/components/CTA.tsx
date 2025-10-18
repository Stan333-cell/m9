import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Pregătit Să-ți Transformi <span className="text-[#C9A961]">Mașina?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Obține o ofertă personalizată astăzi — ne ocupăm noi de fiecare detaliu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <a
            href="tel:0770434921"
            className="bg-zinc-950 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2"
          >
            <Phone className="w-12 h-12 text-[#C9A961] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2">Telefon</h3>
            <p className="text-[#C9A961] text-lg font-bold">0770 434 921</p>
          </a>

          <div className="bg-zinc-950 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2">
            <Mail className="w-12 h-12 text-[#C9A961] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2">Email</h3>
            <p className="text-gray-400">contact@mfdetailing.ro</p>
          </div>

          <div className="bg-zinc-950 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2">
            <MapPin className="w-12 h-12 text-[#C9A961] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2">Zona Serviciu</h3>
            <p className="text-gray-400">București, Ilfov & Împrejurimi</p>
          </div>

          <div className="bg-zinc-950 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 text-center group hover:transform hover:-translate-y-2">
            <Clock className="w-12 h-12 text-[#C9A961] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-white font-semibold mb-2">Program</h3>
            <p className="text-gray-400">Luni - Duminică<br />08:00 - 20:00</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#C9A961]/10 to-transparent border border-[#C9A961]/20 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Servim zona București și Ilfov
          </h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Mașina ta merită cel mai bun tratament. Contactează-ne acum pentru o programare sau pentru mai multe informații.
          </p>
          <a
            href="tel:0770434921"
            className="inline-block bg-[#C9A961] text-black px-12 py-4 rounded-sm text-lg font-bold hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Sună Acum: 0770 434 921
          </a>
        </div>
      </div>
    </section>
  );
}
