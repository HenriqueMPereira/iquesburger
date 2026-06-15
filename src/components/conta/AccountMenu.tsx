'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { LogOut } from 'lucide-react'

export function AccountMenu() {
  const router = useRouter()

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <button onClick={handleLogout}
      className="flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-text transition-colors">
      <LogOut size={16} />
      Sair
    </button>
  )
}
