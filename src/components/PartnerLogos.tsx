import { networks } from "@/data/pharmacies";

export default function PartnerLogos() {
  return (
    <section className="bg-paper py-24 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-ink/50">
            Redes participantes
          </p>
          <h2
            className="font-display uppercase leading-[0.95]"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)" }}
          >
            Está em dobro nas maiores
            <br className="hidden sm:block" /> farmácias do Brasil.
          </h2>
        </div>

        {/* mural de logos — divisórias finas (gap), sem cards */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-4">
          {networks.map((n) => (
            <a
              key={n.id}
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-paper px-4 py-10 transition-colors hover:bg-cimed"
            >
              <span className="font-display text-xl uppercase tracking-wide text-ink/60 transition-colors hover:text-ink sm:text-2xl">
                {n.name}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink/45">
          E mais de 15 redes participantes em todo o país. Consulte a loja parceira mais próxima.
        </p>
      </div>
    </section>
  );
}
