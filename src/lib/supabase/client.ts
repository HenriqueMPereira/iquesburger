import { createBrowserClient } from '@supabase/ssr'

// Este cliente é usado nos componentes do navegador (lado do cliente)
// "Browser client" significa que ele roda no navegador do usuário
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
