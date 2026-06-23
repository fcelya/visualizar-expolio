# Handover — visualizar-expolio

> Estado del proyecto para el siguiente agente. Última actualización: 2026-06-23.
> Fuente de verdad del producto: [`docs/PRD.md`](PRD.md). Plan de construcción: [`docs/BUILD_PROMPT.md`](BUILD_PROMPT.md).

## Qué es

Web de divulgación fiscal (100% estática) que, a partir del sueldo bruto + 3 datos, estima cuánto del valor que genera un asalariado capta el Estado español (cotizaciones, IRPF, IVA, IIEE) y en qué se lo gasta (desglose COFOG), todo trazado a fuentes oficiales.

## Estado actual

**MVP completo y funcional.** Los 9 hitos del PRD están implementados. `typecheck`, tests (20) y `build` en verde.

### Stack (fijado, no re-decidir — ver PRD §6)
- Astro 5 + islas React (`@astrojs/react`), TypeScript estricto.
- Tailwind CSS v4 (vía `@tailwindcss/vite`).
- Zod (validación de datos), Vitest (tests del motor).
- Estado en `URLSearchParams` (resultado compartible). Sin backend/BD/auth.
- Hosting: Cloudflare Pages (build `pnpm build`, output `dist/`).

## Estructura del repo

```
src/
  pages/            index, calcular, resultado, metodologia, fuentes, sobre (.astro)
  layouts/          BaseLayout.astro (nav sticky, meta OG, analítica CF opcional)
  components/
    calculator/     CalculatorForm.tsx (isla form), ResultView.tsx (isla resultado)
    charts/         GastoChart.tsx, RecaudacionBreakdown.tsx, ResultSummaryCards.tsx, AccessibleDataTable.tsx
    ui/             Button, Input, Label, Select, SourceLink (+ formatCurrency/formatNumber/formatPercent)
  lib/
    data/           types.ts (Zod), regions.ts, sources.ts, 2025/tax-params.ts, 2024/spending.ts, index.ts
    engine/         calculate.ts (orquestador), social-security.ts, irpf.ts, consumption.ts,
                    spending-allocation.ts, brackets.ts, types.ts
    url/            encode.ts, decode.ts, constants.ts, index.ts
  styles/           global.css (tema oscuro + animaciones)
test/               data/, engine/, url/ (Vitest)
```

## Cómo arrancar

```bash
# pnpm NO está en PATH por defecto en este WSL (corepack apuntaba a Windows).
# Está instalado en ~/.local/share/pnpm. Para usarlo:
source ~/.bashrc            # o abre terminal nueva
pnpm -v                     # 9.2.0
# Alternativa sin PATH: npx pnpm@9.2.0 <cmd>

pnpm install
pnpm dev                    # http://localhost:4321
pnpm typecheck              # astro check
pnpm test                   # vitest run (20 tests)
pnpm build                  # -> dist/
pnpm lint
```

Ejemplo de resultado: `/resultado?g=30000&r=MAD&c=0&j=0&s=200`

## Motor de cálculo (resumen — detalle en PRD §9.4)

1. Base cotización = `min(bruto, maxAnnualBase 58.914)`.
2. Cotización empresa/trabajador = base × tipos.
3. Valor generado = bruto + cotización empresa.
4. IRPF = escala estatal + autonómica sobre base, menos cuota del mínimo personal/familiar.
5. Neto = bruto − cot. trabajador − IRPF.
6. Consumo = `max(0, neto − ahorro×12)`; IVA = consumo×0,15; IIEE = consumo×0,03.
7. Total al Estado = empresa + trabajador + IRPF + IVA + IIEE.
8. Reparto en gasto: proporcional sobre las 10 divisiones COFOG; cada división desglosa en **grupos COFOG** (segundo nivel: primaria/secundaria, hospitalario/ambulatorio, pensiones 10.2/10.3, deuda 01.7, etc.).

Funciones puras, sin redondeo interno (solo en presentación).

## Cambios recientes (sesión 2026-06-23)

- **Desglose COFOG de segundo nivel (grupos)**: las 10 divisiones en `src/lib/data/2024/spending.ts` tienen subfunciones con cifras exactas 2024 del informe IGAE (AAPP consolidadas). Corregidos códigos de pensiones (10.2 jubilación, 10.3 viudedad/orfandad; antes 10.1/10.2 mal etiquetados) y deuda (01.7 = 39.644 M€, antes estimado 38.900). Validación Zod exige que subfunciones sumen la división (±1 M€).
- **GastoChart** generalizado: badge de destacados derivado de datos; tabla accesible incluye subfunciones indentadas; etiqueta "Desglose por grupos COFOG".
- **Metodología** actualizada: explica por qué se usa IGAE (AAPP consolidadas) y no el PGE (solo Estado central + transferencias).

### Sesión anterior (2026-06-23, MVP)

- **Tema oscuro** moderno en `src/styles/global.css` (tokens `--color-surface`, `--color-surface-hover`, `--color-accent-strong`, animaciones `rise`/`fade`/`bar-grow`, `color-scheme: dark`, respeta `prefers-reduced-motion`).
- **Eliminado el Sankey** de recaudación → `RecaudacionBreakdown.tsx` (barra apilada interactiva con leyenda + tabla accesible plegable).
- **Gasto interactivo**: `GastoChart.tsx` es un acordeón; al pulsar una partida COFOG se despliega su descripción y sus subfunciones (pensiones, intereses de deuda).
- **Descripciones** añadidas a funciones y subfunciones de gasto (`src/lib/data/2024/spending.ts`, tipo `SpendingAllocationItem`).
- **Formato `#,##0`** en `formatCurrency` (coma de miles, sin decimales → `30,000 €`).
- **Eliminada dependencia `recharts`** (ya no se usa): bundle de resultado 428 kB → ~21 kB.

## Pendiente / decisiones abiertas

1. **Separador de miles**: `formatCurrency` usa coma (`30,000 €`, locale `en-US`) por petición literal del usuario (`#,##0`). El público es español (convención `30.000 €`). Si se quiere cambiar: `en-US` → `es-ES` en `src/components/ui/SourceLink.tsx`. PREGUNTAR antes de cambiar.
2. **TODOs de datos (verificar contra fuente primaria antes de lanzar):**
   - `minAnnualBase` 2025 (grupo 1) en `src/lib/data/2025/tax-params.ts` — valor estimado ~16.576.
   - Escalas autonómicas IRPF: transcritas del Apéndice A del PRD; verificar cada una contra subpágina AEAT.
3. **PV/NAV (forales)**: aproximación = escala estatal × 2 + aviso visible. No modelar foral exacto en MVP (fuera de alcance, PRD §9.9).
4. **Fase 2+**: desglose por administración (Estado/CCAA/local/SS) dentro de cada división; tercer nivel COFOG (clases, no publicado por IGAE en España).

## Fuera de alcance (NO construir — PRD §9.9)

Autónomos, rentas de capital/ahorro, deducciones autonómicas específicas, IRPF foral exacto, cuentas/login/BD, backend, ajuste de consumo por cesta, comparativas entre CCAA/años/países, imagen OG dinámica. Todo Fase 2+.

## Notas de entorno

- Node 20, pnpm 9.2.0 (instalado en `~/.local/share/pnpm`).
- Analítica: Cloudflare Web Analytics sin cookies, gated por `PUBLIC_CF_BEACON_TOKEN` (opcional, en BaseLayout).
- CI: GitHub Actions ejecuta typecheck + test + build (`.github/workflows/ci.yml`).
- Hay 3 hints de `astro check` preexistentes (deprecación de `FormEvent` y de la firma de `tseslint.config`); no bloquean.
