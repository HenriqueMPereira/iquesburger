import { createClient } from '@/lib/supabase/server'
import { OrderCard } from '@/components/admin/OrderCard'
import { LogoutButton } from '@/components/admin/LogoutButton'

export const revalidate = 0

export default async function AdminPedidosPage() {
  const supabase = await createClient()

  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name))')
    .in('order_status', ['pending', 'confirmed', 'preparing'])
    .order('created_at', { ascending: true })

  const statusLabel: Record<string, string> = {
    pending: 'Aguardando',
    confirmed: 'Confirmado',
    preparing: 'Preparando',
    ready: 'Pronto',
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-brand-text">Pedidos</h1>
          <p className="text-brand-muted text-sm">Em aberto agora</p>
        </div>
        <LogoutButton />
      </div>

      {!orders || orders.length === 0 ? (
        <div className="text-center py-20 text-brand-muted">
          <p className="text-lg">Nenhum pedido em aberto</p>
          <p className="text-sm mt-1">Os novos pedidos aparecem aqui automaticamente.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} statusLabel={statusLabel} />
          ))}
        </div>
      )}
    </div>
  )
}
