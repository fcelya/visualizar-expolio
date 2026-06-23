# Visualizar-Expolio

Web de divulgación fiscal que estima cuánto del valor que genera un asalariado capta el Estado español y en qué se lo gasta, trazado a fuentes oficiales.

El spec completo está en [`docs/PRD.md`](docs/PRD.md).

## Requisitos

- Node.js ≥ 20
- [pnpm](https://pnpm.io/) 9

### Si `pnpm` no se encuentra

En WSL/Linux, instálalo una vez:

```bash
curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=9.2.0 sh -
source ~/.bashrc   # o abre una terminal nueva
pnpm -v            # debe mostrar 9.2.0
```

Alternativas sin instalar pnpm globalmente:

```bash
npx pnpm@9.2.0 dev          # usa pnpm vía npx
npm run dev                 # funciona si ya existe node_modules/
./node_modules/.bin/astro dev
```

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

El sitio es estático (`dist/`). Dos formas de publicarlo:

### Opción A — Git + dashboard (recomendada)

1. **Sube el repo a GitHub** (aún no hay `remote` configurado):

   ```bash
   git add -A
   git commit -m "Preparar despliegue"
   gh auth login
   gh repo create visualizar-expolio --public --source=. --push
   ```

   Si ya tienes repo, solo añade el remote y haz push:

   ```bash
   git remote add origin git@github.com:TU_USUARIO/visualizar-expolio.git
   git push -u origin master
   ```

2. En [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.

3. Selecciona el repositorio y configura el build:

   | Campo | Valor |
   |-------|--------|
   | **Framework preset** | Astro (o None) |
   | **Build command** | `pnpm build` |
   | **Build output directory** | `dist` |
   | **Root directory** | `/` |

4. En **Settings → Environment variables** (Production), añade si hace falta:

   | Variable | Valor |
   |----------|--------|
   | `NODE_VERSION` | `20` |

5. **Save and Deploy**. La URL será algo como `https://visualizar-expolio.pages.dev`.

6. **Dominio propio** (opcional): Pages → tu proyecto → **Custom domains** → añade tu dominio y sigue el asistente DNS.

### Opción B — CLI (sin Git)

Requiere Node 20+ y cuenta Cloudflare:

```bash
npx wrangler@3 login          # abre el navegador para autenticarte
pnpm deploy                     # build + sube dist/ a Pages
```

La primera vez crea el proyecto `visualizar-expolio` en tu cuenta.

### Analítica (opcional)

Cloudflare Web Analytics sin cookies. En el dashboard de Cloudflare crea un beacon y define en Pages → **Environment variables**:

```bash
PUBLIC_CF_BEACON_TOKEN=tu-token
```

Vuelve a desplegar para que el script se incluya en el HTML.

### Tras el primer deploy

Si usas un dominio distinto de `*.pages.dev`, actualiza `site` en `astro.config.mjs` para que las URLs canónicas y Open Graph sean correctas.

## CI

GitHub Actions ejecuta `typecheck`, `test` y `build` en cada push/PR (ver `.github/workflows/ci.yml`).
