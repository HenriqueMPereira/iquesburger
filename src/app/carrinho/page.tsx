'use client'

import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart'

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantity, updateObservation, total } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 flex flex-col items-center text-center gap-4">
        <ShoppingBag size={48} className="text-brand-border" />
        <h1 className="text-2xl font-bold text-brand-text">Seu carrinho está vazio</h1>
        <p className="text-brand-muted">Adicione itens do cardápio para continuar.</p>
        <Link
          href="/cardapio"
          className="mt-2 bg-brand-amber hover:bg-brand-amber-hover text-brand-bg font-bold px-8 py-3 rounded-full transition-colors"
        >
          Ver cardápio
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-brand-text mb-8">
        Seu pedido
      </h1>

      <div className="space-y-4 mb-8">
        {items.map(({ product, quantity, observation }) => (
          <div key={product.id} className="bg-brand-surface border border-brand-border rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-brand-text">{product.name}</p>
                <p className="text-brand-amber font-bold text-sm mt-0.5">
                  {(product.price * quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-8 h-8 rounded-full bg-brand-border hover:bg-brand-border-light flex items-center justify-center transition-colors text-brand-text"
                >
                  <Minus size={14} />
                </button>
                <span className="w-5 text-center font-semibold text-brand-text">{quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="w-8 h-8 rounded-full bg-brand-border hover:bg-brand-border-light flex items-center justify-center transition-colors text-brand-text"
                >
                  <Plus size={14} />
                </button>
                <button
                  onClick={() => removeItem(product.id)}
                  className="w-8 h-8 rounded-full bg-brand-border hover:bg-red-900 text-brand-muted hover:text-red-400 flex items-center justify-center transition-colors ml-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <input
              type="text"
              placeholder="Alguma observação? (ex: sem cebola)"
              value={observation}
              onChange={(e) => updateObservation(product.id, e.target.value)}
              className="w-full bg-brand-bg border border-brand-border rounded-lg px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-amber transition-colors"
            />
          </div>
        ))}
      </div>

      <div className="bg-brand-surface border border-brand-border rounded-2xl p-4 space-y-4">
        <div className="flex justify-between items-center text-lg font-bold">
          <span className="text-brand-muted">Total</span>
          <span className="text-brand-amber">
            {total().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        </div>

        <Link
          href="/checkout"
          className="block w-full bg-brand-amber hover:bg-brand-amber-hover text-brand-bg font-bold text-center py-4 rounded-full transition-colors"
        >
          Finalizar pedido
        </Link>

        <Link
          href="/cardapio"
          className="block w-full text-center text-brand-muted hover:text-brand-text text-sm transition-colors"
        >
          Continuar comprando
        </Link>
      </div>
    </div>
  )
}
