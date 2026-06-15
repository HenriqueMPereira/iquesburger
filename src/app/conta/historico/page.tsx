import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { AccountMenu } from '@/components/conta/AccountMenu'

const STATUS_LABEL: Record<string, string> = {
  pending: 'Aguardando confirmação',
  confirmed: 'Confirmado',
  preparing: 'Em preparo',
  ready: 'Pronto para retirar',
}

const STATUS_COLOR: Record<string, string> = {
  pending: 'text-yellow-500',
  confirmed: 'text-blue-400',
  preparing: 'text-brand-amber',
  ready: 'text-green-500',
}

export default async function HistoricoPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/conta')

  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(quantity, products(name))')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const userName = user.user_metadata?.name || user.email

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-brand-text">
            Olá, {userName}!
          </h1>
          <p className="text-brand-muted text-sm mt-0.5">Seus pedidos anteriores</p>
        </div>
        <AccountMenu />
      </div>

      {!orders || orders.length === 0 ? (
        <div className="text-center py-16 space-y-3">
          <p className="text-brand-muted">Você ainda não fez nenhum pedido.</p>
          <Link href="/cardapio"
            className="inline-block bg-brand-amber hover:bg-brand-amber-hover text-brand-bg font-bold px-6 py-3 rounded-full transition-colors">
            Ver cardápio
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const date = new Date(order.created_at).toLocaleDateString('pt-BR', {
              day: '2-digit', month: 'short', year: 'numeric',
            })
            return (
              <div key={order.id} className="bg-brand-surface border border-brand-border rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-brand-muted text-sm">{date}</p>
                  <span className={`text-xs font-semibold ${STATUS_COLOR[order.order_status]}`}>
                    {STATUS_LABEL[order.order_status]}
                  </span>
                </div>
                <div className="space-y-1">
                  {order.order_items.map((item: { quantity: number; products: { name: string } }, idx: number) => (
                    <p key={idx} className="text-sm text-brand-text">{item.quantity}× {item.products.name}</p>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-brand-border">
                  <span className="text-brand-amber font-bold">
                    {Number(order.total).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                  <span className="text-brand-muted text-xs">
                    {order.payment_method === 'pay_on_pickup' ? 'Pago na retirada' : 'Pago online'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
