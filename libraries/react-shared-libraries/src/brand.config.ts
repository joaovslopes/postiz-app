// ============================================================
//  NOME DA MARCA — edite aqui para trocar o nome no sistema todo
// ============================================================
export const BRAND_NAME = 'Postiz';

// Troca a palavra "Postiz" pelo nome da marca em qualquer texto.
export const applyBrand = (text: string) =>
  typeof text === 'string' ? text.replace(/Postiz/g, BRAND_NAME) : text;
