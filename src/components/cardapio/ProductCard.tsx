import { Product } from '@/lib/supabase/types'
import { AddToCartButton } from './AddToCartButton'

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex items-center justify-between gap-4 bg-brand-surface border border-brand-border rounded-2xl p-4 hover:border-brand-border-light transition-colors">
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-brand-text text-base leading-snug">{product.name}</h3>
        {product.description && (
          <p className="text-brand-muted text-sm mt-1 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        )}
        <p className="text-brand-amber font-bold mt-2">
          {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
      </div>
      <div className="shrink-0">
        <AddToCartButton product={product} />
      </div>
    </div>
  )
}
