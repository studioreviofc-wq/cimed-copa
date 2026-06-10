// Prefixo de assets para funcionar tanto local (raiz) quanto no GitHub Pages (/cimed-copa).
// next/image respeita basePath sozinho; este helper é para <img> e URLs cruas.
export const BASE_PATH = process.env.NODE_ENV === "production" ? "/cimed-copa" : "";

export const asset = (path: string) => `${BASE_PATH}${path}`;
