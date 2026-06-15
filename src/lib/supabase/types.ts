// Tipos TypeScript que espelham as tabelas do banco de dados no Supabase
// Sempre que você adicionar uma coluna no Supabase, adicione aqui também

export type Category = {
  id: string
  name: string
  order: number
  active: boolean
}

export type Product = {
  id: string
  category_id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  active: boolean
}

export type Order = {
  id: string
  customer_name: string
  customer_phone: string
  user_id: string | null
  payment_method: 'online' | 'pay_on_pickup'
  payment_status: 'pending' | 'paid'
  order_status: 'pending' | 'confirmed' | 'preparing' | 'ready'
  total: number
  created_at: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
  observation: string | null
}
