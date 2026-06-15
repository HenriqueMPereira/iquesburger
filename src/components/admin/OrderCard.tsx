'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type OrderItem = {
  id: string
  quantity: number
  observation: string | null
  products: { name: string }
}

type Order = {
  id: string
  customer_name: string
  customer_phone: string
  payment_method: string
  payment_status: string
  order_status: string
  total: number
  created_at: string
  order_items: OrderItem[]
}

const STATUS_FLOW: Record<string, string> = {
  pending: 'confirmed',
  confirmed: 'preparing',
  preparing: 'ready',
}

const STATUS_BUTTON_LABEL: Record<string, string> = {
  pending: 'Confirmar pedido',
  confirmed: 'Iniciar preparo',
  preparing: 'Marcar como pronto',
}

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  preparing: 'bg-brand-amber/20 text-brand-amber border-brand-amber/30',
  ready: 'bg-green-500/20 text-green-400 border-green-500/30',
}

export function OrderCard({ order, statusLabel }: { order: Order; statusLabel: Record<string, string> }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const nextStatus = STATUS_FLOW[order.order_status]

  const time = new Date(order.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  async function advanceStatus() {
    if (!nextStatus) return
    setLoading(true)
    const supabase = createClient()
    await supabase.from('orders').update({ order_status: nextStatus }).eq('id', order.id)
    router.refresh()
    setLoading(false)
  }

  return (
    <div className="bg-brand-surface border border-brand-border rounded-2xl p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-brand-text">{order.customer_name}</p>
          <p className="text-brand-muted text-sm">{order.customer_phone} · {time}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_BADGE[order.order_status]}`}>
          {statusLabel[order.order_status]}
        </span>
      </div>

      <div className="space-y-1.5">
        {order.order_items.map((item) => (
          <div key={item.id} className="text-sm">
            <span className="text-brand-text">{item.quantity}× {item.products.name}</span>
            {item.observation && (
              <span className="text-brand-muted ml-2">— {item.observation}</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-brand-border">
        <div className="text-sm">
          <span className="text-brand-amber font-bold">
            {Number(order.total).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
          <span className="text-brand-muted ml-2">
            {order.payment_method === 'pay_on_pickup' ? '· paga na retirada' : '· pago online'}
          </span>
        </div>

        {nextStatus && (
          <button onClick={advanceStatus} disabled={loading}
            className="bg-brand-amber hover:bg-brand-amber-hover disabled:bg-brand-border text-brand-bg text-sm font-bold px-4 py-2 rounded-full transition-colors">
            {loading ? '...' : STATUS_BUTTON_LABEL[order.order_status]}
          </button>
        )}
      </div>
    </div>
  )
}
