# Personalização da marca

Tudo o que muda a "cara" do sistema fica em poucos arquivos:

| O que | Arquivo | Como |
|---|---|---|
| **Nome** | `libraries/react-shared-libraries/src/brand.config.ts` | Troque `BRAND_NAME`. Vale para títulos das abas e para todos os textos que diziam "Postiz". |
| **Cores** | `apps/frontend/src/app/brand.scss` | Troque os números R G B. Ex.: `#1A73E8` = `26 115 232`. |
| **Idioma padrão** | `libraries/react-shared-libraries/src/translation/i18n.config.ts` | `fallbackLng = 'pt'`. A lista `languages` define o que aparece no seletor. |
| **Textos em português** | `libraries/react-shared-libraries/src/translation/locales/pt/translation.json` | Edite o texto à direita de cada linha. |
| **Logo** | `apps/frontend/src/components/new-layout/logo.tsx` e `apps/frontend/public/` | (próximo passo: trocar pelo arquivo da marca) |

## Comportamento do idioma

- O sistema abre sempre em português, mesmo se o navegador estiver em inglês.
- Se a pessoa escolher outro idioma no seletor, a escolha fica salva para ela.
