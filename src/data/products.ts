// Marcas/produtos participantes da promoção "leve 2, pague 1".
// "sold" = unidades dobradas nas farmácias parceiras (ilustrativo) — base do ranking "craque da rodada".

export type Product = {
  id: string;
  brand: string;
  name: string;
  category: string;
  blurb: string;
  // cor do "pacote" mock (sem PNG real ainda)
  pkg: string;
  pkgText: string;
  sold: number; // milhares de unidades dobradas
};

export const products: Product[] = [
  {
    id: "lavitan",
    brand: "Lavitan",
    name: "Lavitan A-Z Original",
    category: "Suplemento · multivitamínico",
    blurb: "O nº 1 em vitaminas do Brasil. Energia pra aguentar os 90 minutos e a prorrogação.",
    pkg: "#1747b5",
    pkgText: "#ffffff",
    sold: 2310,
  },
  {
    id: "carmed",
    brand: "Carmed",
    name: "Carmed Balm Labial",
    category: "Cuidado labial",
    blurb: "O hidratante labial que virou febre. Edição torcida pra gritar gol sem ressecar.",
    pkg: "#d8443a",
    pkgText: "#ffffff",
    sold: 1980,
  },
  {
    id: "super",
    brand: "Super",
    name: "Super Frutas Tropicais",
    category: "Higiene bucal · enxaguante",
    blurb: "12 horas de proteção e hálito fresco. Sorriso pronto pra comemorar cada lance.",
    pkg: "#f08a1d",
    pkgText: "#1a1a1a",
    sold: 1540,
  },
  {
    id: "joao-maria",
    brand: "João & Maria",
    name: "João & Maria Sabonete",
    category: "Higiene · cuidado pessoal",
    blurb: "Cuidado suave para a família inteira torcer junto, do bebê ao vovô.",
    pkg: "#e9b949",
    pkgText: "#1a1a1a",
    sold: 1230,
  },
];

export const topProduct = products[0];
