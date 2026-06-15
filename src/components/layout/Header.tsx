'use client'

import Link from 'next/link'
import { ShoppingBag, User } from 'lucide-react'
import { useCartStore } from '@/store/cart'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function Header() {
  const items = useCartStore((s) => s.items)
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setIsLoggedIn(!!data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session?.user)
    })
    return () => subscription.unsubscribe()
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-brand-surface border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-[family-name:var(--font-display)] text-2xl text-brand-amber tracking-wide">
          Ique's Burger
        </Link>

        <div className="flex items-center gap-5">
          <Link
            href={isLoggedIn ? '/conta/historico' : '/conta'}
            className="flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-text transition-colors"
          >
            <User size={20} />
            <span className="hidden sm:inline">{isLoggedIn ? 'Minha conta' : 'Entrar'}</span>
          </Link>

          <Link
            href="/carrinho"
            className="relative flex items-center gap-2 text-sm text-brand-muted hover:text-brand-text transition-colors"
          >
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-amber text-brand-bg text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
            <span className="hidden sm:inline">Carrinho</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
