import { createClient } from '@/lib/supabase/server'
import { CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function PedidoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: order } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name, price))')
    .eq('id', id)
    .single()

  if (!order) notFound()

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-8 space-y-3">
        <CheckCircle size={56} className="text-green-500 mx-auto" />
        <h1 className="font-[family-name:var(--font-display)] text-4xl text-brand-text">
          Pedido confirmado!
        </h1>
        <p className="text-brand-muted">
          Obrigado, <span className="text-brand-text font-medium">{order.customer_name}</span>! Seu pedido foi recebido.
        </p>
      </div>

      <div className="bg-brand-surface border border-brand-border rounded-2xl p-5 space-y-4 mb-6">
        <h2 className="font-semibold text-lg text-brand-text">Resumo do pedido</h2>

        <div className="divide-y divide-brand-border">
          {order.order_items.map((item: {
            id: string
            quantity: number
            unit_price: number
            observation: string | null
            products: { name: string }
          }) => (
            <div key={item.id} className="py-3 flex justify-between items-start">
              <div>
                <p className="font-medium text-brand-text">{item.quantity}× {item.products.name}</p>
                {item.observation && (
                  <p className="text-xs text-brand-muted mt-0.5">Obs: {item.observation}</p>
                )}
              </div>
              <p className="text-brand-amber font-semibold shrink-0 ml-4">
                {(item.unit_price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-between font-bold text-lg pt-2 border-t border-brand-border">
          <span className="text-brand-muted">Total</span>
          <span className="text-brand-amber">
            {Number(order.total).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        </div>
      </div>

      <div className="bg-brand-surface border border-brand-border rounded-2xl p-5 space-y-2 mb-8">
        <h2 className="font-semibold text-brand-text">Próximos passos</h2>
        <p className="text-brand-muted text-sm">
          {order.payment_method === 'pay_on_pickup'
            ? '💳 Você vai pagar na retirada (dinheiro, cartão ou Pix).'
            : '✅ Pagamento online confirmado.'}
        </p>
        <p className="text-brand-muted text-sm">
          📍 Aguarde o aviso no WhatsApp quando seu pedido estiver pronto para retirar.
        </p>
      </div>

      <Link
        href="/"
        className="block w-full text-center bg-brand-border hover:bg-brand-border-light text-brand-text font-semibold py-4 rounded-full transition-colors"
      >
        Voltar ao início
      </Link>
    </div>
  )
}
