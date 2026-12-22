'use client';

import React, { useMemo, useState } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { Beneficios } from './Beneficios';
import { Catalogo, type Produto } from './Catalogo';
import { Sobre } from './Sobre';
import { Contato } from './Contato';
import { Footer } from './Footer';
import { OrcamentoModal, type ItemOrcamento } from './OrcamentoModal';

export default function StoreSite() {
  const [itensOrcamento, setItensOrcamento] = useState<ItemOrcamento[]>([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const handleAddToQuote = (produto: Produto) => {
    setItensOrcamento((atual) => {
      const existente = atual.find((item) => item.produto.id === produto.id);
      if (existente) {
        return atual.map((item) =>
          item.produto.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...atual, { produto, quantidade: 1 }];
    });
  };

  const handleIncrement = (id: string) =>
    setItensOrcamento((atual) =>
      atual.map((item) =>
        item.produto.id === id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      )
    );

  const handleDecrement = (id: string) =>
    setItensOrcamento((atual) =>
      atual
        .map((item) =>
          item.produto.id === id
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );

  const handleRemove = (id: string) =>
    setItensOrcamento((atual) => atual.filter((item) => item.produto.id !== id));

  const totalItens = useMemo(
    () => itensOrcamento.reduce((acc, item) => acc + item.quantidade, 0),
    [itensOrcamento]
  );

  const addedIds = useMemo(
    () => itensOrcamento.map((item) => item.produto.id),
    [itensOrcamento]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header quoteCount={totalItens} onOpenQuote={() => setIsQuoteOpen(true)} />

      <main className="flex-1">
        <Hero />
        <Beneficios />
        <Catalogo onAddToQuote={handleAddToQuote} addedIds={addedIds} />
        <Sobre />
        <Contato />
      </main>

      <Footer />

      <OrcamentoModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        itens={itensOrcamento}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClear={() => setItensOrcamento([])}
      />
    </div>
  );
}
