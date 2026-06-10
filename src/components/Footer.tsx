const BRANDS = ["Lavitan", "Carmed", "Super", "João & Maria"];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      {/* final CTA */}
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between">
        <h2
          className="font-display uppercase leading-[0.88]"
          style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
        >
          O Brasil vai jogar.
          <br />
          <span className="text-cimed">Sua compra vai dobrar.</span>
        </h2>
        <a
          href="#onde-comprar"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-cimed px-8 py-4 font-bold uppercase tracking-wide text-ink transition-transform hover:-translate-y-0.5"
        >
          Encontrar minha farmácia
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 border-t border-paper/10 py-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl tracking-wide">CIMED</span>
              <span className="rounded-full bg-cimed px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-ink">
                em dobro
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-paper/55">
              A maior farmacêutica brasileira em campo pela seleção. Marcas que cuidam de você
              dentro e fora do estádio.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <span
                key={b}
                className="rounded-full border border-paper/15 px-3.5 py-1.5 text-xs font-semibold text-paper/75"
              >
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-paper/10 py-10 text-xs leading-relaxed text-paper/40">
          <p>
            Campanha &ldquo;Brasil jogou, sua compra dobrou&rdquo; válida nas redes
            participantes nos dias de jogo da Seleção Brasileira na Copa. Na compra de uma
            unidade de produto participante, receba outra unidade sem custo. Versões do item
            bonificado podem variar. Exceto mamadeiras, bicos e chupetas. Campanha não sujeita à
            autorização prévia, conforme Lei nº 5.768/71.
          </p>
          <p className="mt-3">
            O uso de medicamentos deve ser racional e consciente, seguindo a prescrição médica.
            Automedicação pode trazer riscos à saúde. Em caso de dúvidas, procure um médico e/ou
            farmacêutico.
          </p>
          <p className="mt-6 text-paper/30">
            © 2026 Cimed · Página conceito de redesign — não é uma página oficial. Imagens
            ilustrativas.
          </p>
        </div>
      </div>
    </footer>
  );
}
