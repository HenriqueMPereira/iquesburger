import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'

// O middleware roda ANTES de qualquer página ser carregada.
// Aqui verificamos se o usuário está logado antes de deixar entrar no /admin.
export async function middleware(request: NextRequest) {
  const response = NextResponse.next()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  // Se tentar acessar /admin sem estar logado, redireciona para o login
  if (request.nextUrl.pathname.startsWith('/admin') &&
      !request.nextUrl.pathname.startsWith('/admin/login')) {
    if (!user) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  // Se já estiver logado e tentar acessar /admin/login, manda direto para os pedidos
  if (request.nextUrl.pathname === '/admin/login' && user) {
    return NextResponse.redirect(new URL('/admin/pedidos', request.url))
  }

  return response
}

export const config = {
  matcher: ['/admin/:path*'],
}
