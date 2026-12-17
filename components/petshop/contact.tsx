const whatsappUrl = "https://wa.me/5511999999999";

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
        <h2 id="contato-title" className="text-3xl font-bold tracking-tight">
          Fale com a gente
        </h2>
        <address className="mt-8 flex flex-col gap-2 not-italic text-foreground/70">
          <span>📍 Rua dos Pets, 123 – Centro</span>
          <span>🕗 Seg a Sáb, das 8h às 19h</span>
          <span>📞 (11) 99999-9999</span>
        </address>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-brand px-6 py-3 font-medium text-background transition-colors hover:bg-brand-dark"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
