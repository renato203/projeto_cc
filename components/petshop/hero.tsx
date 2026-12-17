export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-gradient-to-br from-brand-soft to-background"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-20 text-center sm:px-6 md:py-28">
        <span className="text-6xl" aria-hidden="true">
          🐶🐱
        </span>
        <h1
          id="hero-title"
          className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl"
        >
          Cuidado e carinho para o seu melhor amigo
        </h1>
        <p className="max-w-xl text-lg leading-8 text-foreground/70">
          Banho, tosa, consultas veterinárias e tudo o que seu pet precisa, num
          só lugar.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#contato"
            className="rounded-full bg-brand px-6 py-3 font-medium text-background transition-colors hover:bg-brand-dark"
          >
            Agendar banho
          </a>
          <a
            href="#servicos"
            className="rounded-full border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-foreground/5"
          >
            Ver serviços
          </a>
        </div>
      </div>
    </section>
  );
}
