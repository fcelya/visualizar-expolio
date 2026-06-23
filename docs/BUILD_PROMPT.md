# Prompt de arranque — Construir el MVP

> Pega este prompt a un agente de código (Cursor / Claude Code / Codex) en la raíz del repo. El **spec completo y fuente de verdad** es `docs/PRD.md`; este prompt es el plan de ejecución.

---

## Contexto

Eres el desarrollador de un sitio web público de divulgación fiscal. Su propósito: a partir del sueldo y un par de datos, **estimar cuánto del valor que genera un asalariado capta el Estado español** (cotización empresa + cotización trabajador + IRPF + IVA + impuestos especiales) y **en qué se lo gasta** (desglose funcional COFOG del conjunto de las AAPP), todo **trazado a fuentes oficiales**.

**Lee primero `docs/PRD.md` por completo.** Es vinculante. En especial:
- §4 Scope (qué entra y qué NO en el MVP) y §9.9 (fuera de alcance: no lo construyas).
- §6 Arquitectura técnica (stack fijado, **no lo re-decidas**).
- §9 Build Handoff (esquema de datos, motor de cálculo, rutas, criterios de aceptación, secuencia).
- Apéndice A (datos oficiales 2024/2025 con los que poblar los ficheros, incluidas las 15 escalas autonómicas en A.2.bis).

## Reglas de trabajo

1. **Trabaja por hitos, un hito por PR/sesión** (orden en §9.8, resumido abajo). No saltes hitos ni adelantes features de fases posteriores.
2. Trata los **criterios de aceptación** de §9.7 como definición de "hecho". Antes de cerrar un hito, verifica que se cumplen.
3. **No inventes cifras fiscales.** Usa exactamente las del Apéndice A. Cada parámetro debe quedar enlazado a su fuente (§ "Fuentes oficiales" del PRD). Si una cifra del PRD está marcada como "verificar", déjala con un `TODO` visible en el código y en `/fuentes`, no la inventes.
4. **Tono y estética** (ver nota de tono del PRD y §5): **factual pero duro y crítico**, con estética **limpia y moderna** (cifras enormes como protagonistas, mucho espacio en blanco, paleta sobria con un color de acento para "lo que se va", microinteracciones cuidadas). La dureza viene del mensaje y los números, nunca de un diseño estridente ni de datos exagerados.
5. **Calidad**: TypeScript estricto, motor de cálculo en funciones puras y **testeado con Vitest**, datos validados con **Zod**. Accesible (WCAG AA) y responsive (móvil primero).
6. Al terminar cada hito, deja un resumen breve de lo hecho, cómo correrlo y qué criterios de aceptación quedan verificados.

## Stack (fijado en §6 — no cambiar)

- **Astro** + islas **React** (`@astrojs/react`), **TypeScript** estricto.
- **Tailwind CSS** + componentes propios ligeros (patrón shadcn/ui).
- **Recharts** (Sankey para la cascada de recaudación; Treemap/Barras para el gasto). Cada gráfico con **tabla accesible** equivalente.
- **Zod** (validación de datos), **Vitest** (tests del motor).
- Estado local React + `URLSearchParams` (resultado compartible por URL). **Sin backend, sin BD, sin auth.**
- Hosting estático (Cloudflare Pages o Vercel, free tier). CI con GitHub Actions (typecheck + test + build).
- Analítica sin cookies (Plausible o Cloudflare Web Analytics).
- Gestor de paquetes: **pnpm**.

## Secuencia de hitos (construye en este orden)

1. **Scaffold**: proyecto Astro + React + Tailwind + TS estricto + ESLint/Prettier + Vitest + estructura de carpetas de §9.1 + CI (typecheck/test/build) + deploy estático configurado. Página placeholder.
2. **Datos + validación**: ficheros `TaxParams` (2025) y `SpendingData` (2024) poblados desde el Apéndice A (incluye las 15 escalas autonómicas de A.2.bis, COFOG con intereses de deuda y pensiones destacados) + esquemas **Zod** + tests de que las funciones COFOG **suman el total** y de que existen las **19 `RegionCode`**.
3. **Motor de cálculo** (§9.4): implementa el algoritmo paso a paso (base con topes de cotización, cotizaciones empresa/trabajador, coste-empresa, IRPF estatal+autonómico con mínimos, neto, consumo, IVA, IIEE, total al Estado, tipo efectivo, reparto en gasto). **Funciones puras + tests** con casos conocidos por CCAA y por tramos.
4. **Serialización de URL** (§9.5): `encodeInput`/`decodeInput` con defaults y clamping + tests round-trip.
5. **Formulario `/calcular`** (isla React): 3+1 preguntas (bruto anual, CCAA, situación familiar, ahorro mensual), validación inline, ejemplo precargado.
6. **Resultado – Recaudación**: Sankey "valor generas → desglose → neto tras consumo" + tarjetas resumen + tabla accesible. Copys con tono factual-duro anclados a cifras.
7. **Resultado – Gasto**: Treemap/Barras de las 10 funciones COFOG con **pensiones** e **intereses de la deuda** destacados, en € "tuyos" y %, + tabla accesible.
8. **Contenido**: `/metodologia`, `/fuentes`, `/sobre` (MDX), enlazando cada cifra a su fuente oficial; disclaimer "estimación, no asesoramiento".
9. **Pulido**: estados vacío/error/edge (ahorro ≥ neto → IVA 0; CCAA foral → aviso de aproximación), responsive, accesibilidad AA, analítica sin cookies, imagen OG estática, metadatos sociales.

## Definición de hecho para el MVP (resumen de §9.7)

- Con bruto 30.000 €, Madrid, 0 hijos, ahorro 200 €/mes: el resultado muestra valor generado, cotización empresa, cotización trabajador, IRPF, IVA, IIEE y neto coherentes; cambiar de CCAA cambia el IRPF; ahorro ≥ neto ⇒ IVA = 0.
- El Sankey cuadra (entradas = salidas = valor generado); el desglose de gasto suma el total al Estado (±1 €); pensiones e intereses de deuda destacados.
- Cada cifra fiscal y de gasto enlaza a su fuente oficial; `/fuentes` las lista con URL y año.
- Copiar la URL del resultado y reabrirla reproduce exactamente el mismo cálculo.
- Tests (Zod + Vitest) en verde; typecheck y build limpios; navegable por teclado, contraste AA, gráficos con tabla alternativa, usable en móvil.

## No hacer (§9.9)

Autónomos; rentas de capital/ahorro; deducciones personales/autonómicas específicas; IRPF foral exacto; cuentas/login/BD; backend; ajuste de consumo por cesta; comparativas entre CCAA/años/países; imagen OG dinámica. Todo eso es Fase 2+.

---

**Empieza por el Hito 1 (Scaffold).** Cuando lo termines, párate, resume lo hecho y los criterios cumplidos, y espera revisión antes de pasar al Hito 2.
