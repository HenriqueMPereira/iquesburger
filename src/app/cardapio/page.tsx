import { createClient } from '@/lib/supabase/server'
import { ProductCard } from '@/components/cardapio/ProductCard'

export default async function CardapioPage() {
  const supabase = await createClient()

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('active', true)
    .order('order')

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('active', true)

  if (!categories || !products) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center text-brand-muted">
        Erro ao carregar o cardápio. Tente novamente.
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-brand-text mb-8">
        Cardápio
      </h1>

      <div className="space-y-10">
        {categories.map((category) => {
          const categoryProducts = products.filter((p) => p.category_id === category.id)
          if (categoryProducts.length === 0) return null

          return (
            <section key={category.id}>
              <h2 className="text-lg font-bold text-brand-amber mb-4 pb-2 border-b border-brand-border uppercase tracking-widest">
                {category.name}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
