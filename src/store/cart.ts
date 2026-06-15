import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from '@/lib/supabase/types'

// Um item do carrinho é um produto com quantidade e observação opcional
export type CartItem = {
  product: Product
  quantity: number
  observation: string
}

type CartStore = {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  updateObservation: (productId: string, observation: string) => void
  clearCart: () => void
  total: () => number
}

// "create" cria a store do Zustand — o estado global do carrinho
// "persist" faz o carrinho ser salvo no localStorage, então sobrevive a recarregamentos da página
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const existing = get().items.find((i) => i.product.id === product.id)
        if (existing) {
          // Se o produto já está no carrinho, só incrementa a quantidade
          set((state) => ({
            items: state.items.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }))
        } else {
          set((state) => ({
            items: [...state.items, { product, quantity: 1, observation: '' }],
          }))
        }
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        }))
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        }))
      },

      updateObservation: (productId, observation) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, observation } : i
          ),
        }))
      },

      clearCart: () => set({ items: [] }),

      total: () =>
        get().items.reduce(
          (sum, i) => sum + i.product.price * i.quantity,
          0
        ),
    }),
    {
      name: 'iquesburger-cart', // nome da chave no localStorage
    }
  )
)
