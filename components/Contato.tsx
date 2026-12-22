import React, { useState } from 'react';
import { MapPin, Phone, Camera, MessageCircle, Send, Clock } from 'lucide-react';

export const Contato: React.FC = () => {
  const [nome, setNome] = useState('');
  const [bairro, setBairro] = useState('');
  const [mensagem, setMensagem] = useState('');

  const telefoneWhatsApp = '5574988060779';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = [
      'Olá! Vim pelo site da Bella Vista Construções.',
      nome.trim() ? `Nome: ${nome.trim()}` : '',
      bairro.trim() ? `Bairro / Local: ${bairro.trim()}` : '',
      mensagem.trim() ? `Pedido / Mensagem: ${mensagem.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${telefoneWhatsApp}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b1e3f]">
            Atendimento e Localização
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0b1e3f] sm:text-3xl lg:text-4xl">
            Fala com a Bella Vista
          </h2>
          <p className="text-sm text-slate-600 sm:text-base">
            Tira dúvidas, pede orçamento ou combina a tua entrega de forma rápida e direta.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Coluna Esquerda: Informações da Loja */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0b1e3f]">Endereço</h3>
                <p className="mt-1 text-sm text-slate-600">
                  BA 210, Tabuleiro — Juazeiro / BA
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-600">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0b1e3f]">Telefone e WhatsApp</h3>
                <a
                  href={`https://wa.me/${telefoneWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-orange-600 hover:underline"
                >
                  (74) 98806-0779
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-600">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0b1e3f]">Instagram Oficial</h3>
                <a
                  href="https://instagram.com/bellavistaconstrucoes_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-[#0b1e3f] hover:text-orange-600 hover:underline"
                >
                  @bellavistaconstrucoes_
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0b1e3f]">Logística</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Entrega rápida para a tua obra ou reforma.
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Formulário Rápido para WhatsApp */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-xs sm:p-8 space-y-5"
            >
              <div className="flex items-center gap-2 text-[#0b1e3f]">
                <MessageCircle className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-bold">Enviar pedido rápido no WhatsApp</h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contato-nome"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    O teu nome
                  </label>
                  <input
                    id="contato-nome"
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex.: Carlos Silva"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contato-bairro"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Bairro / Referência
                  </label>
                  <input
                    id="contato-bairro"
                    type="text"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    placeholder="Ex.: Tabuleiro, BA 210"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contato-mensagem"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Materiais ou dúvida
                </label>
                <textarea
                  id="contato-mensagem"
                  rows={4}
                  required
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  placeholder="Escreve os materiais de que precisas, quantidades ou dúvidas..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Enviar no WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};