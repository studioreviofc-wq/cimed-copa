"use client";

import { useMemo } from "react";
import { getNextMatch } from "@/data/matches";
import { useCountdown } from "@/lib/useCountdown";
import { asset } from "@/lib/asset";

const BRANDS = ["Lavitan", "Carmed", "Super", "João & Maria"];

function TimeUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl tabular-nums leading-none sm:text-5xl">{value}</div>
      <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
        {label}
      </div>
    </div>
  );
}

const Colon = () => (
  <span className="font-display text-3xl leading-none text-ink/25 sm:text-4xl">:</span>
);

export default function Hero() {
  const next = useMemo(() => getNextMatch(), []);
  const left = useCountdown(next.kickoff);
  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section className="relative isolate overflow-hidden bg-cimed text-ink">
      {/* Photo layer */}
      <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[56%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/img/hero-fan.jpg")}
          alt="Torcedor com a camisa amarela ergue a bandeira do Brasil em estádio lotado"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-cimed/15 mix-blend-multiply" />
        <div
          aria-hidden
          className="absolute inset-0 lg:hidden"
          style={{ background: "linear-gradient(180deg, var(--color-cimed) 4%, transparent 32%, color-mix(in oklch, var(--color-cimed) 86%, transparent) 100%)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden lg:block"
          style={{ background: "linear-gradient(90deg, var(--color-cimed) 5%, color-mix(in oklch, var(--color-cimed) 50%, transparent) 32%, transparent 68%)" }}
        />
      </div>

      {/* faint 2x watermark */}
      <div
        aria-hidden
        className="font-display pointer-events-none absolute left-[2%] top-[40%] z-0 select-none leading-none text-ink/[0.05]"
        style={{ fontSize: "clamp(10rem, 30vw, 28rem)", transform: "skewX(-7deg)" }}
      >
        2×
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-4 py-6">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl tracking-wide">CIMED</span>
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-cimed">
              em dobro
            </span>
          </div>
          <div className="hidden items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-ink/70 lg:flex">
            {BRANDS.map((b, i) => (
              <span key={b} className="flex items-center gap-2.5">
                {b}
                {i < BRANDS.length - 1 && <span className="text-ink/25">·</span>}
              </span>
            ))}
          </div>
          <span className="hidden text-right text-[11px] font-bold uppercase leading-tight tracking-widest text-ink/65 sm:block">
            Promoção oficial
            <br />
            Copa 2026
          </span>
        </header>

        {/* Main */}
        <div className="flex flex-1 items-center py-10">
          <div className="rise max-w-2xl lg:max-w-[44rem]">
            <p className="mb-6 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.25em] text-ink/75">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-verde" />
              A cada jogo do Brasil
            </p>
            <h1
              className="font-display uppercase leading-[0.88] text-balance"
              style={{ fontSize: "clamp(2.7rem, 6vw, 5.6rem)" }}
            >
              <span className="block italic-skew">O Brasil jogou.</span>
              <span className="block italic-skew">
                Sua compra <span className="stroke-ink">dobrou.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg font-medium text-ink/80 sm:text-xl">
              Leve 2, pague 1 em Lavitan, Carmed, Super e João&nbsp;&amp;&nbsp;Maria.
              A segunda unidade é por nossa conta, enquanto a bola rolar.
            </p>

            {/* Countdown — limpo, sem caixa */}
            <div className="mt-9">
              <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/55">
                <span className="h-px w-6 bg-ink/40" />
                Próximo jogo · Brasil × {next.opponent}
              </p>
              <div className="flex items-start gap-3 sm:gap-4">
                <TimeUnit value={left ? pad(left.days) : "--"} label="dias" />
                <Colon />
                <TimeUnit value={left ? pad(left.hours) : "--"} label="horas" />
                <Colon />
                <TimeUnit value={left ? pad(left.minutes) : "--"} label="min" />
                <Colon />
                <TimeUnit value={left ? pad(left.seconds) : "--"} label="seg" />
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#onde-comprar"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-bold uppercase tracking-wide text-cimed transition-transform duration-300 ease-out hover:-translate-y-0.5"
              >
                Quero o meu em dobro
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center rounded-full border border-ink/30 px-7 py-4 text-base font-bold uppercase tracking-wide transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-cimed"
              >
                Como funciona
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating offer seal — branco, sombra suave */}
      <div className="absolute bottom-24 right-8 z-10 hidden -rotate-3 lg:block">
        <div className="rounded-2xl bg-white px-6 py-5 text-center shadow-[0_24px_55px_-18px_rgba(0,0,0,0.5)]">
          <div className="font-display text-5xl leading-none">2×</div>
          <div className="mt-1.5 font-display text-lg uppercase leading-none">Leve 2, pague 1</div>
          <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-ink/55">
            Vale nos dias de jogo
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="relative z-10 bg-ink py-3.5 text-cimed">
        <div className="flex w-max animate-marquee whitespace-nowrap font-display text-lg uppercase tracking-wide">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex">
              {Array.from({ length: 8 }).map((_, j) => (
                <span key={j} className="mx-6 flex items-center gap-6">
                  Brasil jogou <span className="text-cimed/35">•</span> sua compra dobrou
                  <span className="text-cimed/35">•</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
