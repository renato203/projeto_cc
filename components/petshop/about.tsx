type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "10+", label: "anos de experiência" },
  { value: "5 mil", label: "pets atendidos" },
  { value: "4,9", label: "avaliação dos tutores" },
];

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="scroll-mt-16 bg-brand-soft/40"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2
          id="sobre-title"
          className="text-center text-3xl font-bold tracking-tight"
        >
          Sobre o PetAmigo
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-foreground/70">
          Somos apaixonados por animais. Nossa equipe trata cada pet como parte
          da família, com atendimento atencioso e ambiente seguro.
        </p>
        <dl className="mt-10 grid gap-6 text-center sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-4xl font-bold text-brand">{stat.value}</dd>
              <dt className="mt-1 text-sm text-foreground/70">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
