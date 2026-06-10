"use client";

import { useMemo } from "react";
import { matches, getNextMatch, BRASIL_CODE, type Match } from "@/data/matches";
import { useCountdown } from "@/lib/useCountdown";
import { asset } from "@/lib/asset";

const fmtDate = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long" });
const fmtTime = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });

function gcalLink(m: Match) {
  const start = new Date(m.kickoff);
  const end = new Date(start.getTime() + 2 * 3600 * 1000);
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `Brasil x ${m.opponent} — Cimed em Dobro`,
    dates: `${z(start)}/${z(end)}`,
    details: "Dia de jogo do Brasil: leve 2 e pague 1 em Lavitan, Carmed, Super e João & Maria.",
    location: m.venue,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

function Flag({ code, name }: { code: string | null; name: string }) {
  if (!code) {
    return (
      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-paper/25 font-display text-2xl text-paper/40">
        ?
      </span>
    );
  }
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={asset(`/img/flags/${code}.png`)}
      alt={`Bandeira ${name}`}
      className="h-16 w-16 rounded-full object-cover ring-2 ring-paper/15"
    />
  );
}

function Countdown({ iso }: { iso: string }) {
  const left = useCountdown(iso);
  if (!left) return <span>—</span>;
  return (
    <span className="tabular-nums">
      faltam {left.days}d {left.hours.toString().padStart(2, "0")}h{" "}
      {left.minutes.toString().padStart(2, "0")}m
    </span>
  );
}

export default function Schedule() {
  const next = useMemo(() => getNextMatch(), []);

  return (
    <section id="calendario" className="bg-ink py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* header */}
        <div className="mb-14 flex flex-col gap-4 border-b border-paper/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-cimed">
              <span className="h-px w-8 bg-cimed" /> Calendário da seleção
            </p>
            <h2
              className="font-display uppercase leading-[0.9]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
            >
              Toda partida, <span className="text-cimed">sua compra dobra.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-paper/55">
            A promoção liga junto com o apito inicial de cada jogo do Brasil. Ative o lembrete
            e não perca a vez de levar dois.
          </p>
        </div>

        {/* clean match row — no boxes, divided by thin lines */}
        <ol className="flex flex-col divide-y divide-paper/12 lg:flex-row lg:divide-x lg:divide-y-0">
          {matches.map((m) => {
            const date = new Date(m.kickoff);
            const isNext = m.id === next.id;
            const past = date.getTime() < Date.now();
            return (
              <li
                key={m.id}
                className={`flex flex-1 flex-col items-center px-6 py-10 text-center lg:py-4 ${
                  past ? "opacity-45" : ""
                }`}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                    isNext ? "text-cimed" : "text-paper/45"
                  }`}
                >
                  {isNext ? "Próximo jogo" : m.stage}
                </span>

                <div className="mt-6 grid w-full max-w-[260px] grid-cols-[1fr_auto_1fr] items-center justify-items-center gap-3">
                  <Flag code={BRASIL_CODE} name="Brasil" />
                  <span
                    className={`font-display text-2xl ${isNext ? "text-cimed" : "text-paper/40"}`}
                  >
                    VS
                  </span>
                  <Flag code={m.code} name={m.opponent} />
                </div>

                <div className="mt-4 grid w-full max-w-[260px] grid-cols-[1fr_auto_1fr] items-start justify-items-center gap-3">
                  <span className="font-display text-lg uppercase leading-tight">Brasil</span>
                  <span />
                  <span className="font-display text-lg uppercase leading-tight">
                    {m.opponent}
                  </span>
                </div>

                <div className="mt-5 text-xs font-semibold uppercase tracking-wide text-paper/70">
                  {fmtDate.format(date)} · {fmtTime.format(date)}
                </div>
                <div className="mt-1 text-[11px] text-paper/45">{m.venue}</div>

                <div className="mt-5 text-xs font-bold">
                  {past ? (
                    <span className="uppercase tracking-wider text-paper/40">Encerrado</span>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      {isNext && <span className="text-cimed"><Countdown iso={m.kickoff} /></span>}
                      <a
                        href={gcalLink(m)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 uppercase tracking-wide text-paper underline decoration-cimed decoration-2 underline-offset-4 transition-colors hover:text-cimed"
                      >
                        + Lembrete
                      </a>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
