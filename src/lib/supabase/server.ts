import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// Este cliente é usado nas Server Components e API routes (lado do servidor)
// Ele precisa acessar os cookies para saber se o usuário está logado
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Em Server Components, cookies não podem ser alterados — isso é esperado
          }
        },
      },
    }
  )
}
