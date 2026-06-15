import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 text-center">
      <div className="max-w-lg space-y-4">
        <p className="text-brand-muted text-sm tracking-[0.3em] uppercase">Artesanal & Autêntico</p>

        <h1 className="font-[family-name:var(--font-display)] text-6xl sm:text-8xl text-brand-amber leading-none">
          Ique's<br />Burger
        </h1>

        <p className="text-brand-text/70 text-lg pt-2">
          Burgers artesanais feitos com amor.
        </p>
        <p className="text-brand-muted text-sm">
          Faça seu pedido online e retire na loja.
        </p>

        <div className="pt-4">
          <Link
            href="/cardapio"
            className="inline-block bg-brand-amber hover:bg-brand-amber-hover text-brand-bg font-bold text-lg px-10 py-4 rounded-full transition-colors"
          >
            Ver cardápio
          </Link>
        </div>
      </div>
    </div>
  )
}
