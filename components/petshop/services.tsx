type Service = {
  icon: string;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: "🛁",
    title: "Banho e tosa",
    description: "Higiene completa com produtos suaves para a pele do seu pet.",
  },
  {
    icon: "🩺",
    title: "Veterinário",
    description: "Consultas, vacinas e exames com profissionais experientes.",
  },
  {
    icon: "🏨",
    title: "Hotelzinho",
    description: "Hospedagem segura e divertida enquanto você viaja.",
  },
  {
    icon: "🛍️",
    title: "Loja",
    description: "Rações, brinquedos e acessórios das melhores marcas.",
  },
];

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h2
          id="servicos-title"
          className="text-center text-3xl font-bold tracking-tight"
        >
          Nossos serviços
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.title}
              className="rounded-2xl border border-foreground/10 bg-brand-soft/40 p-6"
            >
              <span className="text-4xl" aria-hidden="true">
                {service.icon}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
