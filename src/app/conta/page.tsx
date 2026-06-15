'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Mode = 'login' | 'signup'

export default function ContaPage() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccessMessage('')

    const supabase = createClient()

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) { setError('E-mail ou senha incorretos.'); setLoading(false); return }
      router.push('/conta/historico')
      router.refresh()
    } else {
      const { error } = await supabase.auth.signUp({
        email, password, options: { data: { name } },
      })
      if (error) { setError(error.message); setLoading(false); return }
      setSuccessMessage('Conta criada! Verifique seu e-mail para confirmar o cadastro.')
      setLoading(false)
    }
  }

  const inputClass = "w-full bg-brand-bg border border-brand-border rounded-lg px-3 py-2.5 text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-amber transition-colors"

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-[family-name:var(--font-display)] text-4xl text-brand-text text-center mb-2">
          {mode === 'login' ? 'Entrar' : 'Criar conta'}
        </h1>
        <p className="text-brand-muted text-sm text-center mb-8">
          {mode === 'login' ? 'Acesse seu histórico de pedidos.' : 'Salve seus pedidos e acompanhe o histórico.'}
        </p>

        {successMessage ? (
          <div className="bg-green-700/20 border border-green-700/40 rounded-xl p-4 text-green-400 text-sm text-center">
            {successMessage}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-1">
                <label className="text-sm text-brand-muted">Seu nome</label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Como quer ser chamado?" className={inputClass} />
              </div>
            )}
            <div className="space-y-1">
              <label className="text-sm text-brand-muted">E-mail</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-brand-muted">Senha</label>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                minLength={6} className={inputClass} />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full bg-brand-amber hover:bg-brand-amber-hover disabled:bg-brand-border text-brand-bg font-bold py-3 rounded-full transition-colors">
              {loading ? '...' : mode === 'login' ? 'Entrar' : 'Criar conta'}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-brand-muted mt-6">
          {mode === 'login' ? 'Não tem conta?' : 'Já tem conta?'}{' '}
          <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}
            className="text-brand-amber hover:text-brand-amber-light font-medium transition-colors">
            {mode === 'login' ? 'Criar agora' : 'Entrar'}
          </button>
        </p>
      </div>
    </div>
  )
}
