// Calendário ilustrativo da Seleção na Copa 2026 (datas fictícias para o conceito).
// Cada jogo do Brasil ativa a promoção "leve 2, pague 1".

export type Match = {
  id: string;
  opponent: string;
  code: string | null; // código ISO do adversário (bandeira); null = a definir
  stage: string;
  kickoff: string; // ISO datetime
  venue: string;
};

export const BRASIL_CODE = "br";

export const matches: Match[] = [
  {
    id: "amistoso-1",
    opponent: "Croácia",
    code: "hr",
    stage: "Amistoso preparatório",
    kickoff: "2026-06-06T16:00:00-03:00",
    venue: "Maracanã, Rio de Janeiro",
  },
  {
    id: "grupo-1",
    opponent: "Marrocos",
    code: "ma",
    stage: "Fase de grupos · Jogo 1",
    kickoff: "2026-06-14T16:00:00-03:00",
    venue: "MetLife Stadium, Nova York",
  },
  {
    id: "grupo-2",
    opponent: "Japão",
    code: "jp",
    stage: "Fase de grupos · Jogo 2",
    kickoff: "2026-06-20T19:00:00-03:00",
    venue: "SoFi Stadium, Los Angeles",
  },
  {
    id: "grupo-3",
    opponent: "Noruega",
    code: "no",
    stage: "Fase de grupos · Jogo 3",
    kickoff: "2026-06-25T16:00:00-03:00",
    venue: "Estádio Azteca, Cidade do México",
  },
  {
    id: "oitavas",
    opponent: "A definir",
    code: null,
    stage: "Oitavas de final",
    kickoff: "2026-07-01T16:00:00-03:00",
    venue: "A definir",
  },
];

export function getNextMatch(now: Date = new Date()): Match {
  const upcoming = matches.find((m) => new Date(m.kickoff).getTime() > now.getTime());
  return upcoming ?? matches[matches.length - 1];
}
