import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag } from 'lucide-react';
import type { Produto } from './Catalogo';

export interface ItemOrcamento {
  produto: Produto;
  quantidade: number;
}

interface OrcamentoModalProps {
  isOpen: boolean;
  onClose: () => void;
  itens: ItemOrcamento[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const OrcamentoModal: React.FC<OrcamentoModalProps> = ({
  isOpen,
  onClose,
  itens,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}) => {
  const [observacao, setObservacao] = useState('');

  if (!isOpen) return null;

  const telefoneWhatsApp = '5574988060779';
  const totalUnidades = itens.reduce((acc, item) => acc + item.quantidade, 0);

  const handleEnviarWhatsApp = () => {
    if (itens.length === 0) return;

    const linhasItens = itens.map(
      (item) =>
        `• ${item.quantidade}x ${item.produto.nome} (${item.produto.unidade})`
    );

    const mensagem = [
      'Olá! Gostaria de pedir um orçamento na *Bella Vista Construções*:',
      '',
      ...linhasItens,
      observacao.trim() ? `\n*Observações:* ${observacao.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${telefoneWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orcamento-titulo"
    >
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between bg-[#0b1e3f] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-orange-400" />
            <div>
              <h2 id="orcamento-titulo" className="text-base font-bold sm:text-lg">
                Lista de Orçamento
              </h2>
              <p className="text-xs text-blue-200">
                {itens.length} {itens.length === 1 ? 'material' : 'materiais'} •{' '}
                {totalUnidades} {totalUnidades === 1 ? 'volume' : 'volumes'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar lista de orçamento"
            className="rounded-lg p-1.5 text-blue-100 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Corpo */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {itens.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <p className="text-sm font-semibold text-slate-700">
                A tua lista de orçamento ainda está vazia.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Adiciona produtos do catálogo para montares o pedido para o WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-200">
                {itens.map(({ produto, quantidade }) => (
                  <li
                    key={produto.id}
                    className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="pr-2">
                      <span className="text-[11px] font-bold uppercase tracking-wide text-orange-600">
                        {produto.categoria}
                      </span>
                      <h3 className="text-sm font-bold text-[#0b1e3f]">{produto.nome}</h3>
                      <p className="text-xs text-slate-500">Unidade: {produto.unidade}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                      <div className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50">
                        <button
                          type="button"
                          onClick={() => onDecrement(produto.id)}
                          aria-label={`Diminuir quantidade de ${produto.nome}`}
                          className="p-2 text-slate-700 hover:bg-slate-200/70 rounded-l-lg"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-9 text-center text-xs font-bold text-[#0b1e3f]">
                          {quantidade}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(produto.id)}
                          aria-label={`Aumentar quantidade de ${produto.nome}`}
                          className="p-2 text-slate-700 hover:bg-slate-200/70 rounded-r-lg"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(produto.id)}
                        aria-label={`Remover ${produto.nome}`}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <label
                  htmlFor="orcamento-obs"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Observações ou endereço de entrega (opcional)
                </label>
                <textarea
                  id="orcamento-obs"
                  rows={2}
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  placeholder="Ex.: Preciso de entrega no Tabuleiro..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Rodapé do Modal */}
        <div className="flex flex-col gap-2.5 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          {itens.length > 0 ? (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-semibold text-slate-500 hover:text-red-600"
            >
              Limpar lista
            </button>
          ) : (
            <span />
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Continuar a ver
            </button>

            <button
              type="button"
              disabled={itens.length === 0}
              onClick={handleEnviarWhatsApp}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enviar no WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};