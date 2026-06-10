// Redes de farmácias parceiras que vendem produtos Cimed.
// A Cimed é distribuidora: a compra acontece nestas redes.

export type Network = {
  id: string;
  name: string;
  url: string; // link da loja (com UTM ilustrativo)
  online: boolean;
};

export const networks: Network[] = [
  { id: "drogasil", name: "Drogasil", url: "https://www.drogasil.com.br/?utm_source=cimed-em-dobro", online: true },
  { id: "paguemenos", name: "Pague Menos", url: "https://www.paguemenos.com.br/?utm_source=cimed-em-dobro", online: true },
  { id: "drogariasp", name: "Drogaria São Paulo", url: "https://www.drogariasaopaulo.com.br/?utm_source=cimed-em-dobro", online: true },
  { id: "drogaraia", name: "Droga Raia", url: "https://www.drogaraia.com.br/?utm_source=cimed-em-dobro", online: true },
  { id: "pacheco", name: "Drogarias Pacheco", url: "https://www.drogariaspacheco.com.br/?utm_source=cimed-em-dobro", online: true },
  { id: "panvel", name: "Panvel", url: "https://www.panvel.com/?utm_source=cimed-em-dobro", online: true },
  { id: "catarinense", name: "Drogaria Catarinense", url: "https://www.drogariacatarinense.com.br/?utm_source=cimed-em-dobro", online: true },
  { id: "drogalider", name: "Drogalíder", url: "https://www.drogalider.com.br/?utm_source=cimed-em-dobro", online: false },
];

// Resultados ilustrativos do "encontre uma loja" (gerados a partir do bairro/cidade do CEP).
export type StoreHit = {
  network: string;
  address: string;
  distanceKm: number;
};

export function mockStoresFor(city: string, uf: string): StoreHit[] {
  const base = ["Drogasil", "Pague Menos", "Droga Raia", "Drogaria São Paulo", "Panvel"];
  const ruas = ["Av. Brasil", "Rua das Palmeiras", "Av. Central", "Rua XV de Novembro", "Av. dos Estádios"];
  return base.map((n, i) => ({
    network: n,
    address: `${ruas[i]}, ${120 + i * 47} — ${city}/${uf}`,
    distanceKm: Number((0.4 + i * 0.6).toFixed(1)),
  }));
}
