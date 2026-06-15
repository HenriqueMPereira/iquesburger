'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cart'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'pay_on_pickup' | 'online'>('pay_on_pickup')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (items.length === 0) return
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name,
          customer_phone: phone,
          payment_method: paymentMethod,
          items: items.map((i) => ({
            product_id: i.product.id,
            quantity: i.quantity,
            unit_price: i.product.price,
            observation: i.observation || null,
          })),
          total: total(),
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Erro ao criar pedido')

      clearCart()
      router.push(`/pedido/${data.orderId}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro inesperado')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return <div className="max-w-2xl mx-auto px-4 py-20 text-center text-brand-muted">Seu carrinho está vazio.</div>
  }

  const inputClass = "w-full bg-brand-bg border border-brand-border rounded-lg px-3 py-2.5 text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-amber transition-colors"

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-brand-text mb-8">
        Finalizar pedido
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="bg-brand-surface border border-brand-border rounded-2xl p-5 space-y-4">
          <h2 className="font-semibold text-lg text-brand-text">Seus dados</h2>

          <div className="space-y-1">
            <label className="text-sm text-brand-muted">Nome completo</label>
            <input required type="text" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Como você prefere ser chamado?" className={inputClass} />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-brand-muted">WhatsApp / Telefone</label>
            <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
              placeholder="(00) 90000-0000" className={inputClass} />
          </div>
        </section>

        <section className="bg-brand-surface border border-brand-border rounded-2xl p-5 space-y-3">
          <h2 className="font-semibold text-lg text-brand-text">Pagamento</h2>

          {(['pay_on_pickup', 'online'] as const).map((method) => (
            <label key={method} className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
              paymentMethod === method
                ? 'border-brand-amber bg-brand-amber/10'
                : 'border-brand-border hover:border-brand-border-light'
            }`}>
              <input type="radio" name="payment" value={method}
                checked={paymentMethod === method} onChange={() => setPaymentMethod(method)}
                className="mt-1 accent-brand-amber" />
              <div>
                <p className="font-semibold text-brand-text">
                  {method === 'pay_on_pickup' ? 'Pagar na retirada' : 'Pagar online'}
                </p>
                <p className="text-sm text-brand-muted">
                  {method === 'pay_on_pickup'
                    ? 'Dinheiro, cartão ou Pix ao buscar o pedido.'
                    : 'Cartão de crédito ou Pix pelo app. (em breve)'}
                </p>
              </div>
            </label>
          ))}
        </section>

        <section className="bg-brand-surface border border-brand-border rounded-2xl p-5">
          <div className="flex justify-between text-lg font-bold">
            <span className="text-brand-muted">Total</span>
            <span className="text-brand-amber">
              {total().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
          </div>
        </section>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button type="submit" disabled={loading || paymentMethod === 'online'}
          className="w-full bg-brand-amber hover:bg-brand-amber-hover disabled:bg-brand-border disabled:cursor-not-allowed text-brand-bg font-bold py-4 rounded-full transition-colors">
          {loading ? 'Enviando pedido...' : paymentMethod === 'online' ? 'Pagamento online em breve' : 'Confirmar pedido'}
        </button>
      </form>
    </div>
  )
}
