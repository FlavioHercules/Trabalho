
import { MapPin, Phone, Clock, Camera, MessageCircle } from "lucide-react";

export default function Footer() {
  const whatsapp = "https://wa.me/?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

  return (
    <footer id="contato" className="bg-red-700 text-white">

      {/* CHAMADA DE CONTATO */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-red-800 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-red-600">

          <div>
            <span className="text-yellow-400 font-bold uppercase text-sm tracking-widest">
              Precisa de materiais?
            </span>

            <h2 className="text-3xl md:text-4xl font-black mt-3">
              Vamos construir juntos?
            </h2>

            <p className="text-red-100 mt-3">
              Entre em contato e solicite seu orçamento.
            </p>
          </div>

          <a
            href="#contato"
            className="flex items-center gap-3 bg-yellow-400 hover:bg-yellow-500 text-red-900 font-bold px-7 py-4 rounded-xl transition whitespace-nowrap"
          >
            <Phone size={22} />
            Ver informações de contato
          </a>
        </div>
      </div>

      {/* INFORMAÇÕES */}
      <div className="max-w-7xl mx-auto px-6 pb-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">

        {/* LOJA */}
        <div>
          <h3 className="text-2xl font-black text-yellow-400">
            JF Material de Construção
          </h3>

          <p className="text-red-100 mt-4 leading-relaxed">
            Qualidade e confiança para sua construção.
            Conte conosco para realizar seu projeto.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="#contato"
              aria-label="Instagram da loja"
              className="bg-red-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-red-900 transition"
            >
              <Camera size={21} />
            </a>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da loja"
              className="bg-red-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-red-900 transition"
            >
              <MessageCircle size={21} />
            </a>
          </div>
        </div>

        {/* NAVEGAÇÃO */}
        <div>
          <h3 className="font-bold text-lg mb-5">Navegação</h3>

          <ul className="space-y-3 text-red-100">
            <li><a href="#inicio" className="hover:text-yellow-400">Início</a></li>
            <li><a href="#produtos" className="hover:text-yellow-400">Produtos</a></li>
            <li><a href="#categorias" className="hover:text-yellow-400">Categorias</a></li>
            <li><a href="#sobre" className="hover:text-yellow-400">Sobre nós</a></li>
            <li><a href="#contato" className="hover:text-yellow-400">Contato</a></li>
          </ul>
        </div>

        {/* CONTATO */}
        <div>
          <h3 className="font-bold text-lg mb-5">Entre em contato</h3>

          <ul className="space-y-5 text-red-100">

            <li className="flex items-start gap-3">
              <MapPin className="text-yellow-400 shrink-0" />
              <span>BA-210, 97 - Tabuleiro, Juazeiro - BA, 48906-000</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone className="text-yellow-400 shrink-0" />
              <span>Telefone — a confirmar</span>
            </li>

            <li className="flex items-center gap-3">
              <Clock className="text-yellow-400 shrink-0" />
              <span>Segunda a sábado - Consulte os horários</span>
            </li>

          </ul>
        </div>

      </div>

      {/* DIREITOS */}
      <div className="border-t border-red-600">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-red-200">
          <p>© {new Date().getFullYear()} JF Material de Construção. Todos os direitos reservados.</p>
          <p>Desenvolvido com dedicação.</p>
        </div>
      </div>

    </footer>
  );
}
