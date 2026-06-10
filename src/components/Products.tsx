import { products, topProduct, type Product } from "@/data/products";

function units(soldK: number) {
  return (soldK / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " mi";
}

/* Slot de imagem do produto + número de "camisa" gigante atrás.
   Para usar foto real: troque o bloco .pack por
   <img src={`/img/products/${p.id}.png`} alt={p.name} className="relative z-10 h-full object-contain" /> */
function ProductShot({
  p,
  rank,
  size = "md",
}: {
  p: Product;
  rank: number;
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "h-56 w-44" : "h-40 w-32";
  const num = size === "lg" ? "20rem" : "13rem";
  return (
    <div className="relative flex items-end justify-center">
      <span
        aria-hidden
        className="font-display absolute -top-2 left-1/2 -translate-x-1/2 select-none leading-none text-ink/[0.07]"
        style={{ fontSize: num }}
      >
        {rank}
      </span>
      <div
        className={`pack relative z-10 flex ${box} items-center justify-center rounded-2xl font-display uppercase leading-none shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]`}
        style={{ background: p.pkg, color: p.pkgText }}
      >
        <span className={`-rotate-90 tracking-wider ${size === "lg" ? "text-3xl" : "text-xl"}`}>
          {p.brand}
        </span>
      </div>
    </div>
  );
}

export default function Products() {
  const rest = products.slice(1);
  return (
    <section id="produtos" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-ink/55">
              <span className="h-px w-8 bg-ink/30" /> Escalação titular
            </p>
            <h2
              className="font-display uppercase leading-[0.9]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
            >
              Os craques que
              <br />
              jogam <span className="stroke-ink">em dobro.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink/60">
            Quatro marcas líderes na promoção. Veja quem a torcida mais levou pra casa nas
            farmácias parceiras.
          </p>
        </div>

        {/* Craque da rodada — painel claro, imagem grande */}
        <div className="relative grid items-center gap-10 rounded-[2rem] bg-white px-7 py-10 ring-1 ring-ink/10 sm:px-12 sm:py-12 lg:grid-cols-[0.9fr_1.1fr]">
          <span
            aria-hidden
            className="absolute right-8 top-8 font-display text-sm uppercase tracking-[0.2em] text-ink/30"
          >
            Craque da rodada
          </span>
          <div className="flex justify-center">
            <ProductShot p={topProduct} rank={1} size="lg" />
          </div>
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-cimed px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-ink">
              MVP · mais vendido
            </p>
            <h3 className="font-display text-3xl uppercase leading-none sm:text-5xl">
              {topProduct.name}
            </h3>
            <p className="mt-4 max-w-md text-base text-ink/65">{topProduct.blurb}</p>
            <div className="mt-7 flex flex-wrap items-center gap-8">
              <div>
                <div className="font-display text-4xl">{units(topProduct.sold)}</div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  unidades dobradas
                </div>
              </div>
              <div className="h-10 w-px bg-ink/10" />
              <a
                href="#onde-comprar"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold uppercase tracking-wide text-cimed transition-transform hover:-translate-y-0.5"
              >
                Onde comprar →
              </a>
            </div>
          </div>
        </div>

        {/* Ranking dos demais — arejado, linhas finas, sem cards */}
        <ol className="mt-8 grid divide-y divide-ink/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {rest.map((p, i) => (
            <li key={p.id} className="group flex flex-col items-center px-6 py-10 text-center">
              <ProductShot p={p} rank={i + 2} />
              <h3 className="mt-6 font-display text-2xl uppercase leading-tight">{p.brand}</h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink/45">
                {p.category}
              </p>
              <p className="mt-3 max-w-xs flex-1 text-sm text-ink/65">{p.blurb}</p>
              <div className="mt-5 flex items-center gap-3 text-xs font-bold">
                <span className="text-ink/55">{units(p.sold)} dobradas</span>
                <span className="text-ink/20">·</span>
                <a
                  href="#onde-comprar"
                  className="uppercase tracking-wide text-ink underline decoration-cimed decoration-2 underline-offset-4 group-hover:text-ink"
                >
                  Onde comprar →
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
