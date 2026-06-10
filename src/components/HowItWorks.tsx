const steps = [
  {
    n: "01",
    title: "Escolha seu produto",
    body: "Lavitan, Carmed, Super ou João & Maria em qualquer farmácia parceira.",
  },
  {
    n: "02",
    title: "O Brasil entra em campo",
    body: "Nos dias de jogo da seleção, a promoção liga junto com o apito inicial.",
  },
  {
    n: "03",
    title: "Leve 2, pague 1",
    body: "A segunda unidade é por nossa conta. Compra dobrada, torcida garantida.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* eyebrow */}
        <p className="mb-10 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-ink/55">
          <span className="h-px w-8 bg-ink/30" /> Como funciona <span className="h-px w-8 bg-ink/30" />
        </p>

        {/* equation */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-display leading-none">
          <span style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)" }}>1</span>
          <span className="text-ink/30" style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}>+</span>
          <span style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)" }}>1</span>
          <span className="text-ink/30" style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}>=</span>
          <span
            className="-rotate-2 rounded-2xl bg-cimed px-6 py-2 text-ink shadow-[5px_5px_0_var(--color-ink)]"
            style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)" }}
          >
            2×
          </span>
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-lg text-ink/70">
          Compre um produto participante e, nos dias de jogo do Brasil, o segundo é por
          nossa conta. <span className="font-bold text-ink">Em dobro, simples assim.</span>
        </p>

        {/* timeline */}
        <div className="relative mt-20">
          {/* dashed connector (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-ink/20 md:block"
            style={{ marginInline: "16%" }}
          />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((s) => (
              <li key={s.n} className="relative flex flex-col items-center text-center md:items-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-cimed font-display text-xl">
                  {s.n}
                </span>
                <h3 className="mt-6 font-display text-2xl uppercase leading-tight">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-ink/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mx-auto mt-16 max-w-2xl text-center text-xs text-ink/45">
          Promoção válida nas redes participantes nos dias de jogo da Seleção Brasileira.
          Exceto mamadeiras, bicos e chupetas. Consulte produtos e regras.
        </p>
      </div>
    </section>
  );
}
