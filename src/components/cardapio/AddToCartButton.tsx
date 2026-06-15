'use client'

import { useState } from 'react'
import { Plus, Check } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { Product } from '@/lib/supabase/types'

export function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)

  function handleClick() {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1 text-sm font-bold px-4 py-2 rounded-full transition-all ${
        added
          ? 'bg-green-700 text-white'
          : 'bg-brand-amber hover:bg-brand-amber-hover text-brand-bg'
      }`}
    >
      {added ? <Check size={16} /> : <Plus size={16} />}
      {added ? 'Adicionado' : 'Adicionar'}
    </button>
  )
}
