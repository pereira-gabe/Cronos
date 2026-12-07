<p align="center">
  <img src="apps/web/assets/logo/logo.png#gh-light-mode-only" alt="Cronos" width="200" />
  <img src="apps/web/assets/logo/logo-dark.png#gh-dark-mode-only" alt="Cronos" width="200" />
</p>

# Cronos

No momento o projeto encontra-se na fase de **prototipação de frontend** (web).

## Stack

- Expo SDK 58, React Native 0.88 e React 19, Expo Router 
- NativeWind 4 (Tailwind 3) 
- TypeScript, ESLint (`eslint-config-expo`)

## Execução

Requer Node 22.13 ou superior (o repositório usa o 24, veja `.nvmrc`).

```bash
npm run install:web   # instala apenas as dependências do web
npm run web           # abre em http://localhost:8081
```

Credencial de teste: `demo@cronos.app` e a senha `cronos123`.

## Scripts

| Script | Função |
| --- | --- |
| `npm run web` | servidor de desenvolvimento |
| `npm run check` | typecheck + lint (mesmo que CI) |
| `npm run build` | build estático em `apps/web/dist` |

## Estrutura

```
apps/web
├── app/              rotas: (auth) login e cadastro, (app) telas internas
├── assets/logo/      
├── assets/favicon.png
├── src/auth/         sessão e credencial dummy (protótipo)
├── src/components/   navegação, formulários, logo, ícones
├── src/data/mock.ts  dados fictícios 
└── src/theme.ts      paleta e hook de tema
```

## CI/CD 

`.github/workflows/ci.yml`: `npm ci`, typecheck, lint, `npm audit` e build web.
`.github/workflows/ci.yml`: ausente nesta fase>
