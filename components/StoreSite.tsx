import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Products from '@/components/Products'
import Footer from '@/components/Footer'
import { BadgeCheck, HeartHandshake, MapPin, PackageCheck, ShieldCheck, ShoppingBasket } from 'lucide-react'

export default function StoreSite() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />

        <section id="destaques" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
              <div>
                <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Catálogo em destaque</span>
                <h2 className="text-4xl md:text-5xl font-black mt-3">Produtos em destaque</h2>
              </div>
              <p className="text-gray-500 max-w-md">Confira uma seleção de materiais para sua obra.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                ["Argamassa pronta", "Indicada para assentamento e regularização.", "R$ 42,90", "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=82"],
                ["Kit de ferramentas", "Conjunto para uso doméstico e profissional.", "R$ 189,90", "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=82"],
                ["Vaso sanitário", "Modelo padrão com acabamento resistente.", "R$ 349,90", "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=82"],
                ["Esmerilhadeira", "Ferramenta versátil para cortes e acabamentos.", "R$ 279,90", "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=82"],
              ].map(([name, description, price, image]) => (
                <article key={name} className="featured-card bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                  <div className="h-52 overflow-hidden"><img src={image} alt={name} className="w-full h-full object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg">{name}</h3>
                    <p className="text-sm text-gray-500 mt-2 min-h-10">{description}</p>
                    <strong className="block text-xl text-red-600 mt-4">{price}</strong>
                    <a href={`https://wa.me/?text=${encodeURIComponent(`Olá! Gostaria de consultar ${name}.`)}`} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center border-2 border-red-600 text-red-600 font-bold text-sm py-3 rounded-lg hover:bg-red-600 hover:text-white transition">Consultar disponibilidade</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
            <div className="h-[420px] rounded-2xl overflow-hidden bg-gray-100">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85" alt="Profissionais em uma obra" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Sobre a loja</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3">Construindo confiança em cada etapa.</h2>
              <p className="text-gray-600 mt-6 leading-relaxed">Somos uma loja comprometida em oferecer materiais de construção e atendimento de qualidade para quem deseja construir ou reformar.</p>
              <p className="text-gray-500 mt-4 leading-relaxed">Atendimento próximo, variedade de materiais e apoio para encontrar as soluções certas para sua obra.</p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Por que escolher nossa loja</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3">Mais facilidade para sua obra</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Differential icon={<HeartHandshake />} title="Atendimento de qualidade" text="Acompanhamento atento às necessidades do cliente." />
              <Differential icon={<PackageCheck />} title="Variedade de produtos" text="Opções para diferentes etapas da construção." />
              <Differential icon={<ShieldCheck />} title="Compromisso com o cliente" text="Relacionamento baseado em confiança e transparência." />
              <Differential icon={<ShoppingBasket />} title="Facilidade na hora de comprar" text="Consulta rápida e orientação pelo WhatsApp." />
            </div>
          </div>
        </section>

        <section className="py-16 bg-red-600 text-white">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <span className="text-yellow-400 font-bold uppercase tracking-widest text-sm">Vamos planejar sua obra?</span>
              <h2 className="text-4xl font-black mt-3">Vai construir ou reformar?</h2>
              <p className="text-red-100 mt-3">Entre em contato conosco e solicite seu orçamento!</p>
            </div>
            <a href="#contato" className="inline-flex items-center gap-2 bg-yellow-400 text-red-900 font-bold px-7 py-4 rounded-xl whitespace-nowrap">
              Ver informações de contato
            </a>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Localização</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3">Mapa da loja</h2>
            </div>
            <div className="map-frame h-[420px] rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 relative">
              <iframe title="Mapa da loja" src="https://www.google.com/maps?q=BA-210%2C%2097%20-%20Tabuleiro%2C%20Juazeiro%20-%20BA%2C%2048906-000&output=embed" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <a href="https://www.google.com/maps/search/?api=1&query=BA-210%2C%2097%20-%20Tabuleiro%2C%20Juazeiro%20-%20BA%2C%2048906-000" target="_blank" rel="noreferrer" className="absolute left-4 bottom-4 bg-white shadow-lg rounded-lg px-4 py-3 text-sm font-bold text-red-700">
                <MapPin className="inline mr-2" size={18} />Abrir no Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function Differential({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="bg-white rounded-xl p-7 text-center border-b-4 border-yellow-400 shadow-sm">
      <div className="w-14 h-14 rounded-full bg-red-600 text-white grid place-items-center mx-auto [&>svg]:w-6 [&>svg]:h-6">{icon}</div>
      <h3 className="font-bold text-lg mt-5">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mt-3">{text}</p>
    </article>
  )
}
