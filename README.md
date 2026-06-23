# Visualizar-Expolio

Web de divulgación fiscal que estima cuánto del valor que genera un asalariado capta el Estado español y en qué se lo gasta, trazado a fuentes oficiales.

El spec completo está en [`docs/PRD.md`](docs/PRD.md).

## Requisitos

- Node.js ≥ 20
- [pnpm](https://pnpm.io/) 9

## Desarrollo local

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:4321](http://localhost:4321).

## Scripts

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build estático en `dist/` |
| `pnpm preview` | Previsualiza el build |
| `pnpm typecheck` | Comprobación de tipos (Astro + TS) |
| `pnpm test` | Tests (Vitest) |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier |

## Estructura

```
src/
  pages/            # Rutas Astro
  components/       # Astro + React (islas)
    calculator/
    charts/
  lib/
    engine/         # Motor de cálculo
    data/           # Datos fiscales y COFOG
    url/            # Serialización URL
  content/          # MDX (metodología, fuentes, sobre)
  styles/
test/               # Tests Vitest
```

## Deploy (Cloudflare Pages)

1. Conecta el repositorio en [Cloudflare Pages](https://pages.cloudflare.com/).
2. Configuración de build:
   - **Build command:** `pnpm build`
   - **Build output directory:** `dist`
   - **Node version:** 20
3. Cloudflare detectará `pnpm` si existe `pnpm-lock.yaml` en la raíz.

No se necesitan secretos para el MVP (sitio 100% estático).

## CI

GitHub Actions ejecuta `typecheck`, `test` y `build` en cada push/PR (ver `.github/workflows/ci.yml`).
