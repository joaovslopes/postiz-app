// Idioma padrão do sistema. Quem nunca escolheu um idioma vê o sistema nesta língua.
export const fallbackLng = 'pt';

// Idiomas que aparecem no seletor (o primeiro é o padrão).
// Para reativar outros, basta adicionar o código: 'fr', 'de', 'it', 'he', 'ru', 'zh', 'ja', 'ko', 'ar', 'tr', 'vi'.
export const languages = [fallbackLng, 'en', 'es'];

export const defaultNS = 'translation';
export const cookieName = 'i18next';
export const headerName = 'x-i18next-current-language';
