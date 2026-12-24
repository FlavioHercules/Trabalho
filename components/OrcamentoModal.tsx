
import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  ShoppingBag,
  Package,
  ClipboardList,
} from 'lucide-react';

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
  const [copiadoVisual, setCopiadoVisual] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const telefoneWhatsApp = '5574988060779';

  const totalUnidades = itens.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const formatarQuantidade = (quantidade: number) => {
    return `${quantidade} ${quantidade === 1 ? 'item' : 'itens'}`;
  };

  // Gerenciamento do foco e tecla ESC.
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }

      // Mantém o foco dentro do modal.
      if (event.key === 'Tab' && modalRef.current) {
        const elementos = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        );

        const primeiro = elementos[0];
        const ultimo = elementos[elementos.length - 1];

        if (!primeiro || !ultimo) return;

        if (event.shiftKey && document.activeElement === primeiro) {
          event.preventDefault();
          ultimo.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === ultimo
        ) {
          event.preventDefault();
          primeiro.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);

      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  // Evita rolagem da página com o modal aberto.
  useEffect(() => {
    if (!isOpen) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleEnviarWhatsApp = () => {
    if (itens.length === 0) return;

    const linhasItens = itens.map(
      ({ produto, quantidade }, index) =>
        `${index + 1}. ${produto.nome}\n   Quantidade: ${quantidade} ${produto.unidade}`
    );

    const mensagem = [
      'Olá! Gostaria de solicitar um orçamento na *Bella Vista Construções*.',
      '',
      '*Lista de materiais:*',
      '',
      ...linhasItens,
      '',
      `*Total de itens:* ${itens.length}`,
      `*Quantidade total:* ${totalUnidades} unidades/volumes`,
      observacao.trim()
        ? `\n*Observações / endereço de entrega:*\n${observacao.trim()}`
        : '',
      '',
      'Aguardo o retorno. Obrigado!',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${telefoneWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleLimparLista = () => {
    const confirmar = window.confirm(
      'Tem certeza de que deseja remover todos os produtos da lista?'
    );

    if (confirmar) {
      onClear();
    }
  };

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="orcamento-titulo"
        aria-describedby="orcamento-descricao"
        className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-h-[90vh]"
      >
        {/* Cabeçalho */}
        <div className="flex shrink-0 items-center justify-between bg-[#0b1e3f] px-5 py-4 text-white sm:px-6">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <ShoppingBag className="h-5 w-5 text-orange-400" />
            </div>

            <div>
              <h2
                id="orcamento-titulo"
                className="text-base font-bold sm:text-lg"
              >
                Lista de orçamento
              </h2>

              <p
                id="orcamento-descricao"
                className="mt-0.5 text-xs text-blue-200"
              >
                {formatarQuantidade(itens.length)} selecionados
                {' • '}
                {totalUnidades} {totalUnidades === 1 ? 'volume' : 'volumes'}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar lista de orçamento"
            className="rounded-lg p-2 text-blue-100 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">

          {itens.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
                <Package className="h-7 w-7 text-[#0b1e3f]" />
              </div>

              <h3 className="mt-4 text-base font-bold text-[#0b1e3f]">
                Sua lista está vazia
              </h3>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
                Adicione produtos do catálogo para montar seu pedido
                de orçamento.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-xl bg-[#0b1e3f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <>
              {/* Resumo */}
              <div className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-[#0b1e3f]" />

                  <span className="text-sm font-bold text-[#0b1e3f]">
                    Materiais selecionados
                  </span>
                </div>

                <span className="rounded-full bg-[#0b1e3f] px-3 py-1 text-xs font-bold text-white">
                  {itens.length}
                </span>
              </div>

              {/* Lista */}
              <ul className="divide-y divide-slate-200">
                {itens.map(({ produto, quantidade }) => (
                  <li
                    key={produto.id}
                    className="py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                      {/* Informações */}
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                          {produto.categoria}
                        </span>

                        <h3 className="mt-1 text-sm font-bold leading-snug text-[#0b1e3f]">
                          {produto.nome}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Unidade: {produto.unidade}
                        </p>
                      </div>

                      {/* Quantidade e remoção */}
                      <div className="flex items-center justify-between gap-3 sm:justify-end">

                        <div
                          className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50"
                          aria-label={`Quantidade de ${produto.nome}`}
                        >
                          <button
                            type="button"
                            onClick={() => onDecrement(produto.id)}
                            disabled={quantidade <= 1}
                            aria-label={`Diminuir quantidade de ${produto.nome}`}
                            className="rounded-l-lg p-2.5 text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>

                          <span
                            className="min-w-10 text-center text-sm font-bold text-[#0b1e3f]"
                            aria-live="polite"
                          >
                            {quantidade}
                          </span>

                          <button
                            type="button"
                            onClick={() => onIncrement(produto.id)}
                            aria-label={`Aumentar quantidade de ${produto.nome}`}
                            className="rounded-r-lg p-2.5 text-slate-700 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(produto.id)}
                          aria-label={`Remover ${produto.nome} da lista`}
                          title="Remover produto"
                          className="rounded-lg p-2.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Observações */}
              <div className="border-t border-slate-200 pt-5">
                <label
                  htmlFor="orcamento-obs"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                >
                  Observações ou endereço de entrega
                  <span className="ml-1 font-normal normal-case text-slate-400">
                    (opcional)
                  </span>
                </label>

                <textarea
                  id="orcamento-obs"
                  rows={3}
                  maxLength={500}
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  placeholder="Ex.: Preciso de entrega no bairro Tabuleiro..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
                />

                <p className="mt-1 text-right text-[11px] text-slate-400">
                  {observacao.length}/500 caracteres
                </p>
              </div>
            </>
          )}
        </div>

        {/* Rodapé */}
        <div className="shrink-0 border-t border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">

          {itens.length > 0 ? (
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Revise seus materiais antes de enviar.
              </span>

              <button
                type="button"
                onClick={handleLimparLista}
                className="text-xs font-semibold text-slate-500 transition hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Limpar lista
              </button>
            </div>
          ) : null}

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              Continuar comprando
            </button>

            <button
              type="button"
              disabled={itens.length === 0}
              onClick={handleEnviarWhatsApp}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar orçamento
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
