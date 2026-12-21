
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Cimentos e argamassas", description: "Bases e soluções para cada etapa da obra.", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=82" },
  { name: "Areia e brita", description: "Agregados para estruturas e acabamentos.", image: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&w=900&q=82" },
  { name: "Materiais hidráulicos", description: "Tubos, conexões e itens para instalações.", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=82" },
  { name: "Materiais elétricos", description: "Componentes para instalações elétricas.", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=82" },
  { name: "Ferramentas", description: "Equipamentos para profissionais e obras.", image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=82" },
  { name: "Tintas e acessórios", description: "Proteção, cor e acabamentos para ambientes.", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=82" },
  { name: "Pisos e revestimentos", description: "Opções para renovar interiores e exteriores.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=82" },
  { name: "Materiais para acabamento", description: "Detalhes finais para entregar seu projeto.", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=82" },
];

export default function Products() {
  return (
    <section id="produtos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* CABEÇALHO */}
        <div id="categorias" className="text-center max-w-2xl mx-auto mb-14 scroll-mt-24">
          <span className="text-red-600 font-bold uppercase tracking-widest text-sm">
            Nosso catálogo
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3">
            Tudo para sua <span className="text-red-600">construção.</span>
          </h2>

          <p className="text-gray-500 mt-4">
            Encontre os materiais que você precisa para construir,
            reformar e transformar.
          </p>
        </div>

        {/* CATEGORIAS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="category-photo h-56 overflow-hidden bg-gray-200">
                <img src={category.image} alt={`Imagem ilustrativa da categoria ${category.name}`} className="w-full h-full object-cover" />
                <span>{category.name}</span>
              </div>

              {/* INFORMAÇÕES */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {category.name}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {category.description}
                </p>

                <a
                  href="#destaques"
                  className="inline-flex items-center gap-2 mt-5 text-red-600 font-bold hover:text-red-800 transition"
                >
                  Ver destaques
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
