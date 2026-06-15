import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Esta é uma API route — uma função que roda no SERVIDOR (não no navegador).
// Quando o checkout envia os dados do pedido via fetch('/api/orders'), essa função é chamada.
// Ela recebe os dados, salva no Supabase e retorna o ID do pedido criado.

export async function POST(request: NextRequest) {
  try {
    // 1. Lê o corpo da requisição (os dados enviados pelo checkout)
    const body = await request.json()
    const { customer_name, customer_phone, payment_method, items, total } = body

    // 2. Validação básica — garante que os campos obrigatórios estão presentes
    if (!customer_name || !customer_phone || !items?.length) {
      return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 })
    }

    const supabase = await createClient()

    // 3. Verifica se o cliente está logado para associar o pedido à conta dele
    const { data: { user } } = await supabase.auth.getUser()

    // 4. Cria o pedido principal na tabela "orders"
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_name,
        customer_phone,
        payment_method,
        payment_status: 'pending',
        order_status: 'pending',
        total,
        user_id: user?.id ?? null, // Se logado, vincula ao usuário; senão, fica null
      })
      .select('id')
      .single() // .single() retorna um objeto em vez de um array

    if (orderError || !order) {
      console.error('Erro ao criar pedido:', orderError)
      return NextResponse.json({ error: 'Erro ao salvar pedido' }, { status: 500 })
    }

    // 4. Cria os itens do pedido na tabela "order_items"
    // Cada item é associado ao pedido recém-criado pelo order_id
    const orderItems = items.map((item: {
      product_id: string
      quantity: number
      unit_price: number
      observation: string | null
    }) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      unit_price: item.unit_price,
      observation: item.observation,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) {
      console.error('Erro ao salvar itens:', itemsError)
      return NextResponse.json({ error: 'Erro ao salvar itens do pedido' }, { status: 500 })
    }

    // 5. Retorna o ID do pedido para redirecionar o cliente para a página de confirmação
    return NextResponse.json({ orderId: order.id }, { status: 201 })
  } catch (err) {
    console.error('Erro inesperado:', err)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}
