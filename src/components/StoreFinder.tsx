"use client";

import { useState } from "react";
import { mockStoresFor } from "@/data/pharmacies";
import StoreMap, { type MapPoint } from "@/components/StoreMap";

type Center = { lat: number; lng: number };
type Result = {
  city: string;
  uf: string;
  center: Center;
  stores: MapPoint[];
};

function mapsLink(network: string, address: string) {
  const q = encodeURIComponent(`${network} ${address}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

// Distribui as parceiras ao redor do CEP (raio = distância) para caírem em pontos reais do mapa.
function spread(center: Center, stores: ReturnType<typeof mockStoresFor>): MapPoint[] {
  const latRad = (center.lat * Math.PI) / 180;
  return stores.map((s, i) => {
    const angle = (Math.PI * 2 * i) / stores.length + 0.7;
    return {
      ...s,
      lat: center.lat + (s.distanceKm / 111) * Math.sin(angle),
      lng: center.lng + (s.distanceKm / (111 * Math.cos(latRad))) * Math.cos(angle),
    };
  });
}

async function geocode(digits: string) {
  const r = await fetch(`https://brasilapi.com.br/api/cep/v2/${digits}`);
  if (!r.ok) return null;
  const d = await r.json();
  let lat = parseFloat(d?.location?.coordinates?.latitude);
  let lng = parseFloat(d?.location?.coordinates?.longitude);
  if (!isFinite(lat) || !isFinite(lng)) {
    try {
      const n = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&country=Brazil&postalcode=${digits}`
      );
      const arr = await n.json();
      const hit =
        arr?.[0] ??
        (await (
          await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&country=Brazil&city=${encodeURIComponent(d.city || "")}&state=${encodeURIComponent(d.state || "")}`
          )
        ).json())?.[0];
      if (hit) {
        lat = parseFloat(hit.lat);
        lng = parseFloat(hit.lon);
      }
    } catch {
      /* segue sem coords */
    }
  }
  if (!isFinite(lat) || !isFinite(lng)) return null;
  return { city: d.city as string, uf: d.state as string, center: { lat, lng } };
}

export default function StoreFinder() {
  const [cep, setCep] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [active, setActive] = useState<number | null>(null);

  function onCepChange(v: string) {
    const digits = v.replace(/\D/g, "").slice(0, 8);
    setCep(digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits);
  }

  async function search(e: React.FormEvent) {
    e.preventDefault();
    const digits = cep.replace(/\D/g, "");
    setError("");
    setResult(null);
    if (digits.length !== 8) {
      setError("Digite um CEP completo (8 dígitos).");
      return;
    }
    setLoading(true);
    try {
      const geo = await geocode(digits);
      if (!geo) {
        setError("CEP não encontrado. Confira e tente de novo.");
      } else {
        setResult({
          city: geo.city,
          uf: geo.uf,
          center: geo.center,
          stores: spread(geo.center, mockStoresFor(geo.city, geo.uf)),
        });
      }
    } catch {
      setError("Não deu pra buscar agora. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="onde-comprar" className="bg-cimed py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-ink/70">
              <span className="h-px w-8 bg-ink/50" /> Onde comprar
            </p>
            <h2
              className="font-display uppercase leading-[0.9]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
            >
              Seu CEP. <span className="stroke-ink">Sua farmácia.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink/70">
            A Cimed é a fábrica por trás das marcas. Quem entrega o leve 2, pague 1 é a
            farmácia parceira mais perto de você. Descubra onde:
          </p>
        </div>

        {/* search bar */}
        <form
          onSubmit={search}
          className="flex max-w-xl flex-col gap-3 rounded-full bg-white p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] sm:flex-row sm:items-center"
        >
          <span className="flex flex-1 items-center gap-3 px-5">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ink/50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 1 1 18 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              inputMode="numeric"
              value={cep}
              onChange={(e) => onCepChange(e.target.value)}
              placeholder="Digite seu CEP"
              aria-label="CEP"
              className="w-full bg-transparent py-3 text-lg font-semibold outline-none placeholder:text-ink/40"
            />
          </span>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-ink px-8 py-3.5 font-bold uppercase tracking-wide text-cimed transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading ? "Buscando…" : "Buscar"}
          </button>
        </form>
        {error ? (
          <p className="mt-4 text-sm font-bold text-ink">{error}</p>
        ) : !result ? (
          <p className="mt-4 text-sm text-ink/65">
            Ex.: 01310-100. Acendemos as redes parceiras mais próximas com a promoção ativa.
          </p>
        ) : null}

        {/* results + map */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* results */}
          <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)] sm:p-8">
            {result ? (
              <>
                <p className="text-sm font-bold uppercase tracking-wide text-ink/55">
                  {result.stores.length} parceiras perto de {result.city}/{result.uf}
                </p>
                <ul className="mt-2 divide-y divide-ink/10">
                  {result.stores.map((s, i) => (
                    <li
                      key={i}
                      onMouseEnter={() => setActive(i)}
                      onMouseLeave={() => setActive(null)}
                      className={`flex items-center gap-4 rounded-xl px-2 py-3.5 transition-colors ${
                        active === i ? "bg-cimed/25" : ""
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm text-cimed">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg uppercase leading-none">{s.network}</p>
                        <p className="truncate text-xs text-ink/55">{s.address}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold">{s.distanceKm} km</span>
                      <a
                        href={mapsLink(s.network, s.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-xs font-bold uppercase tracking-wide text-ink underline decoration-cimed decoration-2 underline-offset-4"
                      >
                        Rota →
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-2 text-center">
                <span className="font-display text-2xl uppercase text-ink/70">Pronto pra torcer?</span>
                <span className="max-w-xs text-sm text-ink/55">
                  Busque seu CEP e a gente mostra as parceiras mais próximas no mapa, com distância e rota.
                </span>
              </div>
            )}
          </div>

          {/* real map */}
          <div className="relative overflow-hidden rounded-3xl ring-1 ring-ink/10 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.4)]">
            <StoreMap
              center={result?.center ?? null}
              stores={result?.stores ?? []}
              active={active}
              onActive={setActive}
            />
            {!result && (
              <div className="pointer-events-none absolute inset-0 z-[500] flex flex-col items-center justify-center gap-2 bg-paper/70 px-6 text-center backdrop-blur-[1px]">
                <span className="font-display text-2xl uppercase text-ink/75">Mapa da torcida</span>
                <span className="max-w-[15rem] text-sm text-ink/60">
                  Digite seu CEP para acender as farmácias parceiras perto de você.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
