# ¿En qué se gastan mi dinero? — Design Spec / PRD

*One-line pitch: una web sencilla que, a partir de tu sueldo y un par de datos, estima cuánto del valor que generas recauda el Estado español (cotizaciones, IRPF, IVA…) y en qué se lo gasta, todo trazado a fuentes oficiales.*

*Status: draft v1 · Última actualización: 2026-06-23*

> **Tono y estética (decidido).** Tono **factual pero duro y crítico**: cada cifra está respaldada por fuente oficial (rigor innegociable), pero la narrativa no es neutra — subraya sin rodeos cuánto del valor que generas capta el Estado y lo confronta con en qué se gasta. Los datos hacen el trabajo; los copys los enmarcan con franqueza incómoda, **sin inventar ni exagerar** (la credibilidad es el arma). **Look & feel limpio y moderno**: tipografía grande y clara, mucho espacio en blanco, cifras como protagonistas, paleta sobria con acentos para destacar lo que "se va", microinteracciones cuidadas. La dureza viene del *mensaje y los números*, no de un diseño estridente.

---

## 1. Overview & Vision

- **Problema.** Pagar impuestos en España es abstracto y fragmentado: la nómina solo enseña una parte (IRPF + cotización del trabajador), oculta la cotización de empresa (que también sale del valor que generas), y el IVA/impuestos especiales se pagan "a goteo". Nadie ve la foto completa de cuánto del valor que genera capta el Estado, ni en qué se gasta.
- **Solución.** Un calculador web de 3 preguntas que reconstruye la **cascada completa**: valor que generas (coste para tu empresa) → cotizaciones (empresa + trabajador) → IRPF → neto → IVA e impuestos especiales sobre tu consumo. Y luego reparte tu aportación total sobre el **gasto público real** (educación, sanidad, pensiones, intereses de la deuda, etc.), usando el desglose funcional del conjunto de las Administraciones Públicas. Cierra con una sección de **fuentes y metodología** que respalda cada número.
- **Por qué ahora.** Datos oficiales abiertos y actualizados (AEAT, IGAE/Hacienda, Seguridad Social), sensibilidad social alta sobre presión fiscal y gasto público, y herramientas de visualización web que hacen barato construir algo claro y compartible.
- **Cómo se ve el éxito.** Métrica de activación: % de visitantes que completan el cálculo y llegan a ver el desglose de gasto (objetivo >40%). Métrica de difusión: nº de resultados compartidos (URL con parámetros). Métrica de credibilidad: cada cifra del producto enlaza a una fuente oficial verificable (objetivo 100%).

## 2. Users & Market

- **Persona primaria.** Trabajador **asalariado** español (cuenta ajena), 25-55 años, con curiosidad fiscal/política, que conoce su salario bruto anual pero no sabe cuánto "cuesta" realmente a su empresa ni cómo se reparte el gasto público. Quiere una respuesta rápida y honesta, no un simulador de nómina profesional.
- **Alternativas actuales.** Calculadoras de nómina (sueldo neto) que se quedan en IRPF + cotización del trabajador; artículos de prensa con porcentajes sueltos; los Presupuestos Generales del Estado (ilegibles para el ciudadano medio); o, simplemente, nada.
- **Panorama competitivo.** Calculadoras de sueldo neto (Cinco Días, idealista, etc.) → fuertes en neto, **no** muestran cotización de empresa, ni IVA, ni el lado del gasto. Portales de transparencia presupuestaria (p. ej. visores de PGE) → fuertes en gasto, desconectados de "tu" aportación personal. **Hueco:** nadie une "lo que generas / lo que aportas" con "en qué se gasta" en una sola narrativa personal.
- **Diferenciación / wedge.** (1) Parte del **coste-empresa** (valor real generado), no del bruto; (2) incluye consumo (IVA + IIEE), no solo renta y cotizaciones; (3) conecta directamente tu aportación con el **desglose de gasto** real; (4) **trazabilidad total** a fuentes oficiales.

## 3. Business Model

Proyecto de **divulgación/utilidad pública**, no comercial en su núcleo. El MVP no monetiza. Opciones sostenibles más adelante, sin comprometer la independencia percibida:

- **Donaciones** (Stripe / Ko-fi / GitHub Sponsors) — botón discreto.
- **Contenido / newsletter** sobre fiscalidad y gasto público.
- Explícitamente **no** ads de terceros en el MVP (dañan la credibilidad de un proyecto "de datos") ni venta de datos.

Coste de operar el MVP ≈ **0–10 €/mes** (hosting estático en free tier + dominio). No hay backend ni base de datos que pagar. Ver §6.

## 4. Scope

### MVP (must-haves)
1. **Calculadora de recaudación** con 3 preguntas: salario bruto anual, comunidad autónoma, situación familiar (nº de hijos / declaración individual o conjunta) + 1 dato de consumo fácil (**ahorro mensual aproximado**).
2. **Visualización de la cascada** de recaudación por concepto: cotización empresa, cotización trabajador, IRPF, IVA, impuestos especiales → y lo que te queda neto-tras-consumo.
3. **Desglose de gasto**: tomando tu aportación total estimada, repartirla proporcionalmente sobre las 10 divisiones COFOG del conjunto de las AAPP (con intereses de la deuda y pensiones destacados), en € "tuyos" y en %.
4. **Sección Fuentes y Metodología**: cada parámetro con su fuente oficial, año de referencia, y explicación del método y sus límites.
5. **Compartir resultado** vía URL con parámetros (sin backend).
6. **Responsive** y accesible (es el principal canal será móvil/redes).

### Later (v2+)
- Perfil **autónomo** (cuota por tramos de rendimientos netos).
- Ajuste fino del consumo (cesta por categorías, no solo ahorro).
- Comparativa entre comunidades autónomas y entre años.
- Comparativa internacional (OCDE).
- Desgloses COFOG de segundo nivel (grupos) interactivos.
- Imagen OG dinámica con tu resultado para compartir en redes.
- Modo "familia/hogar" (sumar dos salarios).

### Non-goals
- **No** es una calculadora de nómina exacta ni asesoramiento fiscal (deducciones personales, autonómicas específicas, rentas del ahorro/capital, planes de pensiones, etc. quedan fuera). Es un **estimador divulgativo**.
- **No** cubre IRPF foral (País Vasco y Navarra) con precisión en el MVP (ver Open Questions).
- **No** hay cuentas de usuario, login ni persistencia en servidor.
- **No** rentas de capital, autónomos, ni sociedades en el MVP.

## 5. User Experience

### Flujo principal
1. **Landing** → titular claro ("Descubre cuánto del valor que generas se queda el Estado y en qué se gasta") + CTA "Calcular".
2. **3 preguntas** (una pantalla, scroll corto o stepper): bruto anual → CCAA → situación familiar → ahorro mensual. Botón "Ver resultado".
3. **Resultado – Recaudación**: cascada/Sankey "Valor que generas → desglose → lo que te queda". Cifras grandes y honestas (€ y %). Texto: "De los X € que generas, el Estado recauda Y € (Z%)".
4. **Resultado – Gasto**: "Esos Y € se reparten así" → treemap/barras de las 10 funciones COFOG, con pensiones e intereses de deuda resaltados, en € tuyos.
5. **Fuentes y metodología**: enlazada desde cada cifra y desde el menú.
6. **Compartir**: copia URL con tus parámetros / botón a redes.

### Arquitectura de la información (sitemap)
- `/` Landing + acceso al calculador.
- `/calcular` Las 3 preguntas (o integradas en `/`).
- `/resultado` Resultado (recaudación + gasto) — estado derivado de los parámetros en la URL.
- `/metodologia` Método, supuestos y límites.
- `/fuentes` Listado de fuentes oficiales con enlaces y año.
- `/sobre` Qué es, quién lo hace, aviso de "estimación, no asesoramiento".

### Estados clave
- **Vacío/inicial**: ejemplo precargado (p. ej. bruto 30.000 €, Madrid, sin hijos) para que se vea valor sin teclear.
- **Cargando**: el cálculo es instantáneo (cliente); no hay spinners de red salvo carga inicial.
- **Error/validación**: bruto fuera de rango, campos vacíos → mensajes inline.
- **Edge cases**: bruto muy alto (aplicar topes de base de cotización), ahorro ≥ neto (consumo = 0 → IVA = 0), CCAA foral (mostrar aviso de aproximación).

### Principios de diseño y tono
- **Limpio y moderno**: una idea por pantalla, cifras enormes como protagonistas, mucho espacio en blanco, jerga mínima con tooltips, paleta sobria con un acento para resaltar "lo que se va".
- **Factual pero duro**: los copys enmarcan las cifras con franqueza incómoda (p. ej. "Trabajas hasta [fecha] solo para el Estado"), pero **siempre** anclados a un dato con fuente. Nada de adjetivos huecos ni cifras infladas.
- **Honestidad radical**: mostrar supuestos, rangos y límites; nunca aparentar una precisión que no se tiene. La transparencia es lo que da licencia al tono crítico.
- **Accesibilidad** (WCAG AA): contraste, navegación por teclado, gráficos con alternativa textual/tabla.

## 6. Technical Architecture

> La clave de este producto **no es la infraestructura** (no hay backend, ni BD, ni auth, ni pagos en el MVP), sino la **exactitud de los datos y del motor de cálculo**. El stack debe ser lo más simple posible y el esfuerzo concentrarse en los datos y el cálculo.

- **Arquitectura.** Sitio **100% estático** generado en build. Páginas de contenido (landing, metodología, fuentes) prerenderizadas; el calculador es una **isla de interactividad** en React. Todo el cálculo ocurre **en el cliente** a partir de datos estáticos tipados. Entradas del usuario se codifican en **query params** de la URL (estado compartible, sin servidor). Sin llamadas de red en runtime salvo analítica.
- **Frontend.** **Astro** (content-first, JS casi nulo en páginas de contenido, SEO excelente) + **islas React** (`@astrojs/react`) para el calculador. **TypeScript** estricto. *Por qué:* el producto es content + una herramienta interactiva; Astro es el encaje natural y mantiene la web ligera y rápida. *Alternativa:* **Next.js 16 (App Router) con `output: 'export'`** desplegado en Vercel — más familiar para muchos agentes y mejor si se prevé mucha interactividad/SSR a futuro; el coste es más JS y más andamiaje del necesario hoy.
- **Estilos / UI.** **Tailwind CSS** + componentes propios ligeros (patrón shadcn/ui: Radix + Tailwind copiados al repo, sin lock-in). *Alternativa:* Mantine si se quiere kit "con pilas incluidas".
- **Gráficos.** **Recharts** dentro de la isla React: **Sankey** para la cascada de recaudación y **Treemap/BarChart** para el gasto. *Alternativa:* `visx` (más control, más código) o `@nivo` (Sankey/Treemap muy pulidos). Cada gráfico debe tener equivalente en **tabla accesible**.
- **Estado / datos (frontend).** Estado local de React en la isla; sincronización con `URLSearchParams`. No hace falta Redux/Zustand. No hace falta TanStack Query (no hay API).
- **Backend / API.** **Ninguno en el MVP.** (Futuro opcional: función serverless para generar imágenes OG dinámicas — Vercel OG / Satori.)
- **Modelo de datos.** No hay BD; el "modelo" son **ficheros de datos tipados** versionados (parámetros fiscales por año, gasto por año, fuentes). Esquema en §9.
- **Base de datos y almacenamiento.** No aplica en MVP.
- **Auth.** No aplica.
- **Servicios de terceros.** Analítica **Plausible** o **Cloudflare Web Analytics** (sin cookies → sin banner de consentimiento; encaja con RGPD y con un proyecto "de datos"). Monitorización de errores **Sentry** (opcional, plan gratuito).
- **Hosting / infra.** **Cloudflare Pages** o **Vercel** (free tier), build en push. **CI:** GitHub Actions (typecheck + test del motor de cálculo + build). Dominio propio (~10 €/año).
- **Dependencias clave (resumen).**
  - Astro — framework de sitio estático con islas.
  - React + `@astrojs/react` — interactividad del calculador.
  - TypeScript — tipado estricto del motor y los datos.
  - Tailwind CSS — estilos.
  - Recharts — Sankey/Treemap/Barras.
  - Zod — validación del esquema de los ficheros de datos en build/test.
  - Vitest — tests del motor de cálculo (crítico).
  - Plausible/Cloudflare Analytics — métricas sin cookies.
- **Notas de escalado.** Todo estático escala "infinito" vía CDN. El único punto de mantenimiento es la **actualización anual de datos** (un PR que cambia los ficheros del año). Si en el futuro se añaden cálculos pesados o personalización por servidor, migrar la isla a Next.js + funciones serverless; hoy sería sobre-ingeniería.

## 7. Risks, Assumptions & Open Questions

### Top risks
- **Exactitud y credibilidad.** Un error en una cifra hunde la confianza de todo el proyecto. Mitigación: trazabilidad a fuente oficial por parámetro, tests del motor con casos conocidos, revisión por alguien con conocimiento fiscal antes de lanzar.
- **Sesgo percibido.** El encuadre (nombre, copys) puede leerse como propaganda y restar credibilidad. Mitigación: tono neutral, mostrar supuestos, enlazar fuentes.
- **Simplificación excesiva.** El IVA/IIEE personal es intrínsecamente una estimación; deducciones personales no se modelan. Mitigación: comunicarlo claramente como "estimación", ofrecer rangos.
- **Desfase de datos.** Las cifras cambian cada año (tipos, escalas autonómicas, COFOG). Mitigación: datos versionados por año + recordatorio anual de actualización.

### Key assumptions
- El usuario conoce su **salario bruto anual** (asunción razonable para asalariados).
- El **consumo** se aproxima como `neto − ahorro`, gravado a un **tipo efectivo de IVA** medio (~15%) más un tipo efectivo de **impuestos especiales** (~3%). Es una aproximación divulgativa, no la cesta real del usuario.
- Repartir la aportación individual sobre el desglose COFOG agregado es una **proxy** (asume que "tu euro" se gasta como el euro medio del conjunto de AAPP).

### Open questions
1. ~~**Tono editorial**~~ → **Decidido**: factual pero duro/crítico, estética limpia y moderna (ver nota de tono al inicio y §5).
2. **Año de referencia**: ¿mezclar el año más reciente disponible por fuente (cotizaciones e IRPF 2025, recaudación y COFOG 2024) o fijar un único año? Recomendación: usar el **más reciente por dominio** y declararlo en cada cifra.
3. **CCAA forales** (País Vasco, Navarra): ¿excluir, o incluir con aviso de "aproximación con escala de régimen común"? Recomendación MVP: incluir con aviso.
4. **Impuestos especiales**: ¿tipo efectivo plano sobre consumo (simple) o estimación por categorías (más fino, v2)? Recomendación MVP: tipo efectivo plano.
5. **Cuota patronal y "valor que generas"**: confirmar que el relato parte del **coste-empresa** (bruto + cotización empresa). (Asumido sí.)

## 8. Roadmap / Phasing

- **Fase 1 — MVP** (este spec): calculador asalariado (3+1 preguntas), cascada de recaudación, desglose de gasto COFOG, fuentes/metodología, compartir por URL. Datos: cotizaciones/IRPF 2025, recaudación/COFOG 2024.
- **Fase 2**: autónomos; ajuste fino de consumo; comparativa entre CCAA; imagen OG para compartir.
- **Fase 3**: comparativa internacional (OCDE); desgloses COFOG de 2º nivel; modo hogar.
- **Hitos de validación**: (a) revisión fiscal de cifras OK antes de lanzar; (b) tras lanzar, ≥40% de visitantes llegan al desglose de gasto; (c) feedback cualitativo de "lo entiendo y me fío" antes de invertir en Fase 2.

---

# Apéndice A — Datos oficiales de referencia (para poblar los ficheros de datos)

> Todas las cifras llevan fuente. **Verificar contra la fuente primaria** al implementar; las escalas autonómicas completas deben transcribirse del Manual Práctico de Renta 2025 (AEAT), no inventarse.

## A.1 Cotizaciones a la Seguridad Social — Régimen General 2025
*Fuente: Orden PJC/178/2025 (BOE-A-2025-3780).*

| Concepto | Total | Empresa | Trabajador |
|---|---|---|---|
| Contingencias comunes | 28,30% | 23,60% | 4,70% |
| Desempleo (contrato indefinido) | 7,05% | 5,50% | 1,55% |
| Desempleo (contrato temporal) | 8,30% | 6,70% | 1,60% |
| FOGASA | 0,20% | 0,20% | 0,00% |
| Formación profesional | 0,70% | 0,60% | 0,10% |
| MEI (Mec. Equidad Intergeneracional) | 0,80% | 0,67% | 0,13% |
| Contingencias profesionales (AT/EP) | según actividad (tarifa primas) | sí (media ~1,5%) | 0,00% |

- **Total trabajador (indefinido) ≈ 6,48%**; **Total empresa (indefinido) ≈ 31,07% + AT/EP**.
- **Base máxima de cotización 2025**: 4.909,50 €/mes ⇒ tope anual ≈ **58.914 €** (aplicar tope a empresa y trabajador). **Base mínima** según grupo. *Verificar importes exactos en la Orden.*
- **MEI 2026** sube a 0,90% (0,75% empresa / 0,15% trabajador) — dato para el fichero del año 2026.
- AT/EP: para MVP usar un tipo medio configurable (p. ej. 1,5%); la tarifa real depende del CNAE (DA 4ª Ley 42/2006).

## A.2 IRPF 2025 — escala general estatal
*Fuente: AEAT, Manual Práctico Renta 2025, art. 63.1 Ley IRPF.*

| Base liquidable hasta (€) | Tipo estatal |
|---|---|
| 12.450 | 9,50% |
| 20.200 | 12,00% |
| 35.200 | 15,00% |
| 60.000 | 18,50% |
| 300.000 | 22,50% |
| en adelante | 24,50% |

- A esta escala se le **suma la escala autonómica** de la CCAA de residencia. Las 15 escalas autonómicas de régimen común vigentes para el ejercicio **2025** están en **A.2.bis**. Tipos marginales autonómicos máximos: desde **20,5%** (Madrid) hasta **29,5%** (C. Valenciana).
- **Mínimo personal y familiar** (estatal, 2025): contribuyente **5.550 €**; descendientes: 1º **2.400**, 2º **2.700**, 3º **4.000**, 4º y ss. **4.500** (+2.800 si <3 años). *Verificar y completar ascendientes/discapacidad en el Manual.*
- **Reducción por rendimientos del trabajo (art. 20)** y **gastos deducibles (2.000 €)**: aplicar según importes 2025 del Manual. *Transcribir constantes exactas.*

## A.2.bis Escalas autonómicas del IRPF 2025 (régimen común)

Tipos marginales por tramo de **base liquidable general**, en €. Cada fila aplica su tipo al tramo correspondiente; se **suman** a la escala estatal de A.2.

*Fuentes: AEAT (Manual Renta 2025, gravamen autonómico) para C. Valenciana; Junta de Extremadura (Portal Tributario) para Extremadura; recopilación de escalas autonómicas vigentes 2025 (incluye reformas con efectos 1-ene-2025, p. ej. Cataluña DL 5/2025) para el resto. **Recomendado:** verificar cada escala contra su subpágina oficial AEAT antes de lanzar (patrón de URL: `.../gravamen-autonomico/<slug>.html`).*

**Andalucía** (5 tramos) — 13.000:9,5 | 21.100:12 | 35.200:15 | 60.000:18,5 | resto:22,5
**Aragón** (9) — 13.972,5:9,5 | 21.210:12 | 36.960:15 | 52.500:18,5 | 60.000:20,5 | 80.000:23 | 90.000:24 | 130.000:25 | resto:25,5
**Asturias** (8) — 12.450:9 | 17.707:12 | 33.007:14 | 53.407:19,2 | 70.000:21,5 | 90.000:22,5 | 175.000:25 | resto:26
**Baleares** (9) — 10.000:9 | 18.000:11,25 | 30.000:14,25 | 48.000:17,5 | 70.000:19 | 90.000:21,75 | 120.000:22,75 | 175.000:23,75 | resto:24,75
**Canarias** (7) — 12.450:9 | 17.707:11,5 | 33.007:14 | 53.407:18,5 | 90.000:23,5 | 120.000:25 | resto:26
**Cantabria** (6) — 13.000:8,5 | 21.000:11 | 35.200:14,5 | 60.000:18 | 90.000:22,5 | resto:24,5
**Castilla-La Mancha** (5) — 12.450:9,5 | 20.200:12 | 35.200:15 | 60.000:18,5 | resto:22,5
**Castilla y León** (5) — 12.450:9 | 20.200:12 | 35.200:14 | 53.407:18,5 | resto:21,5
**Cataluña** (8, DL 5/2025) — 12.500:9,5 | 22.000:12,5 | 33.000:16 | 53.000:19 | 90.000:21,5 | 120.000:23,5 | 175.000:24,5 | resto:25,5
**Extremadura** (9) — 12.450:8 | 20.200:10 | 24.200:16 | 35.200:17,5 | 60.000:21 | 80.200:23,5 | 99.200:24 | 120.200:24,5 | resto:25
**Galicia** (5) — 12.985:9 | 21.069:11,65 | 35.200:14,9 | 60.000:18,4 | resto:22,5
**Madrid** (5) — 13.362:8,5 | 19.004:10,7 | 35.425:12,8 | 57.320:17,4 | resto:20,5
**Murcia** (5) — 12.450:9,5 | 20.200:11,2 | 34.000:13,3 | 60.000:17,9 | resto:22,5
**La Rioja** (8) — 12.450:8 | 20.200:10,6 | 35.200:13,6 | 40.000:17,8 | 50.000:18,3 | 60.000:19 | 120.000:24,5 | resto:27
**Comunidad Valenciana** (11, AEAT) — 12.000:9 | 22.000:12 | 32.000:15 | 42.000:17,5 | 52.000:20 | 62.000:22,5 | 72.000:25 | 100.000:26,5 | 150.000:27,5 | 200.000:28,5 | resto:29,5

> Notación: `X:t` = "hasta X € de base liquidable, tipo t%"; `resto:t` = tramo final "en adelante". El límite superior de cada tramo es el `X` de la fila siguiente.

**Ceuta y Melilla**: aplican la escala autonómica del art. 65 LIRPF (coincide con la estatal de A.2); además existe una deducción específica del 60% **fuera de alcance del MVP**. Para `CEU`/`MEL`, usar como `regionalScales` la misma escala estatal.

**País Vasco (`PV`) y Navarra (`NAV`)**: territorios **forales** con IRPF propio (no régimen común). En el MVP **no se modelan con exactitud**: usar como aproximación la escala estatal duplicada (estatal×2) y mostrar siempre un **aviso visible** de "estimación aproximada, normativa foral no aplicada".

## A.3 Imposición sobre el consumo (IVA + Impuestos Especiales)
*Fuentes: AEAT, Informe Anual de Recaudación Tributaria 2024; "tipos efectivos".*

- **Tipo efectivo de IVA sobre el consumo de los hogares**: histórico ~13–15%; 2023 ~14,3% (mínimo por rebajas temporales); 2025 ~**15,1%**. **Valor por defecto MVP: 15%**.
- **Impuestos Especiales** (hidrocarburos, tabaco, alcohol, electricidad): recaudación 2024 ≈ 22.128 M€. Para MVP, modelar como **tipo efectivo plano sobre el consumo ≈ 3%** (parámetro configurable). *Marcar como aproximación.*

## A.4 Recaudación tributaria total (contexto / calibración)
*Fuente: AEAT, Informe Anual de Recaudación Tributaria 2024.*

| Figura | 2024 (M€) |
|---|---|
| Total ingresos tributarios AEAT | 294.734 |
| IRPF | 129.408 |
| IVA | 90.541 |
| Impuesto sobre Sociedades | 39.096 |
| Impuestos Especiales | 22.128 |
| Cotizaciones sociales (Seg. Social) | 165.574 |

## A.5 Gasto del conjunto de las AAPP por función (COFOG) 2024
*Fuente: IGAE / Ministerio de Hacienda, "Clasificación funcional del gasto de las AAPP (COFOG)", serie 2020-2024 (P). Total = 725.001 M€.*

| Cód. | División COFOG | 2024 (M€) | % del gasto |
|---|---|---|---|
| 10 | Protección social | 297.532 | 41,0% |
| 07 | Salud | 102.942 | 14,2% |
| 01 | Servicios públicos generales* | 92.551 | 12,8% |
| 04 | Asuntos económicos | 80.908 | 11,2% |
| 09 | Educación | 65.862 | 9,1% |
| 03 | Orden público y seguridad | 28.628 | 3,9% |
| 08 | Ocio, cultura y religión | 19.193 | 2,6% |
| 05 | Protección del medio ambiente | 15.539 | 2,1% |
| 02 | Defensa | 14.233 | 2,0% |
| 06 | Vivienda y servicios comunitarios | 7.613 | 1,1% |
| | **Total** | **725.001** | **100%** |

- \* Dentro de **01 Servicios públicos generales** está la subfunción **intereses de la deuda pública** (COFOG 01.7). El usuario pidió ver explícitamente el "pago de la deuda": **extraer 01.7** del informe IGAE y mostrarlo como categoría destacada (≈2,4% del PIB en 2024 ⇒ del orden de 38–39 mil M€; *tomar la cifra exacta de la tabla IGAE*).
- Dentro de **10 Protección social**, destacar **pensiones** (jubilación + supervivencia), que rondan el **28% del gasto público total** (Fedea sobre datos IGAE). *Tomar grupos 10.1–10.9 del informe para el desglose opcional.*

---

# 9. Build Handoff (para un agente de código)

**Cómo usar esta sección.** Construye en el orden de hitos de §9.8, **un hito por sesión/PR**, tratando los criterios de aceptación como definición de "hecho". El stack está fijado en §6: no lo re-decidas. El corazón del proyecto es la **exactitud del motor de cálculo** (§9.4) y la **trazabilidad de datos** (§9.3); pon ahí el rigor.

## 9.1 Repo y convenciones
- **App única** (no monorepo). Gestor: **pnpm**. Lenguaje: **TypeScript estricto** (`strict: true`).
- Lint/format: **ESLint + Prettier**. Tests: **Vitest**.
- Estructura sugerida:
  ```
  src/
    pages/            # Astro: index, calcular, resultado, metodologia, fuentes, sobre
    components/       # Astro + React (islas)
      calculator/     # isla React del calculador
      charts/         # Sankey, Treemap, tablas accesibles
    lib/
      engine/         # motor de cálculo (TS puro, sin dependencias de UI)
      data/           # ficheros de datos por año + loaders + validación Zod
      url/            # serialización de inputs ⇄ URLSearchParams
    content/          # metodología y textos (MD/MDX)
    styles/
  test/               # tests del motor (Vitest)
  ```
- Commits convencionales (`feat:`, `fix:`, `data:`). Un PR por hito.

## 9.2 Entorno y cuentas a aprovisionar
- **Hosting**: Cloudflare Pages **o** Vercel (free tier). Sin secretos para el MVP.
- **Analítica**: cuenta Plausible **o** Cloudflare Web Analytics → variable `PUBLIC_ANALYTICS_DOMAIN` (o token). Sin cookies.
- **Sentry (opcional)**: `PUBLIC_SENTRY_DSN`.
- No hay BD, ni claves de pago, ni email en el MVP.

## 9.3 Esquema de datos (ficheros tipados, no BD)

Los datos viven en `src/lib/data/<año>/` como objetos TS validados con **Zod** en build y test. Tres entidades:

```ts
// Parámetros fiscales de un año
interface TaxParams {
  year: number;                  // p.ej. 2025
  socialSecurity: {
    maxAnnualBase: number;       // tope anual de cotización (€)
    minAnnualBase: number;
    employer: SSRates;           // tipos a cargo de la empresa
    employee: SSRates;           // tipos a cargo del trabajador
    atEpDefaultRate: number;     // AT/EP por defecto (empresa), p.ej. 0.015
  };
  irpf: {
    stateScale: TaxBracket[];                 // escala estatal
    regionalScales: Record<RegionCode, TaxBracket[]>; // por CCAA (régimen común + Ceuta/Melilla)
    personalMinimum: number;                  // 5550
    childMinimums: number[];                  // [2400, 2700, 4000, 4500]
    childUnder3Extra: number;                 // 2800
    workIncomeReduction: WorkIncomeReductionParams; // art. 20
    otherDeductibleExpenses: number;          // 2000
  };
  consumption: {
    vatEffectiveRate: number;    // 0.15
    exciseEffectiveRate: number; // 0.03 (impuestos especiales)
  };
  meta: { sources: SourceRef[]; notes: string };
}

interface SSRates {
  commonContingencies: number; // 0.236 / 0.047
  unemployment: number;        // 0.055 / 0.0155 (indefinido)
  fogasa: number;              // 0.002 / 0
  vocationalTraining: number;  // 0.006 / 0.001
  mei: number;                 // 0.0067 / 0.0013
}

interface TaxBracket { upTo: number | null; rate: number } // upTo null = "en adelante"

type RegionCode = 'AND'|'ARA'|'AST'|'BAL'|'CAN'|'CANT'|'CYL'|'CLM'|'CAT'|'EXT'|'GAL'|'MAD'|'MUR'|'RIO'|'CVA'|'CEU'|'MEL'|'PV'|'NAV';

// Gasto público por función de un año
interface SpendingData {
  year: number;
  total: number;                 // 725001 (M€)
  functions: SpendingFunction[]; // 10 divisiones COFOG
  meta: { sources: SourceRef[]; notes: string };
}
interface SpendingFunction {
  code: string;                  // '10','07',...
  name: string;                  // 'Protección social'
  amount: number;                // M€
  highlight?: boolean;           // pensiones, intereses deuda
  subfunctions?: { code: string; name: string; amount: number }[]; // p.ej. 01.7 intereses, 10.1 vejez
  description: string;           // explicación divulgativa
}

// Fuente citable
interface SourceRef {
  id: string;
  publisher: string;             // 'AEAT','IGAE','BOE'
  title: string;
  url: string;
  referenceYear: number;
  backs: string[];               // qué parámetros respalda
}
```

**Reglas de datos**
- Cada `TaxParams`/`SpendingData` debe validar con Zod (sumas, rangos, completitud de las 19 `RegionCode`).
- `SpendingData.functions` debe **sumar exactamente** `total` (test obligatorio).
- Forales (`PV`,`NAV`) en MVP: usar escala de régimen común con flag de aviso, o duplicar la estatal como aproximación documentada.

## 9.4 Motor de cálculo (TS puro, `src/lib/engine/`)

Entrada y salida:
```ts
interface CalculatorInput {
  grossAnnual: number;     // salario bruto anual
  region: RegionCode;
  children: number;        // nº de hijos a cargo
  jointReturn: boolean;    // declaración conjunta (MVP: tratar simple)
  monthlySavings: number;  // ahorro mensual aproximado
  contractType?: 'indefinido' | 'temporal';
}

interface CalculatorResult {
  valueGenerated: number;      // coste empresa = bruto + cotización empresa (con tope)
  employerSS: number;
  employeeSS: number;
  irpf: number;
  netIncome: number;           // bruto - empleadoSS - IRPF
  consumption: number;         // max(0, neto - ahorro anual)
  vat: number;
  excise: number;
  totalToState: number;        // employerSS + employeeSS + irpf + vat + excise
  effectiveRateOnValue: number;// totalToState / valueGenerated
  takeHomeAfterConsumptionTax: number;
  breakdown: { concept: string; amount: number }[]; // para Sankey
  spendingAllocation: { code: string; name: string; amount: number; pct: number; highlight?: boolean }[];
}
```

Algoritmo (en orden):
1. **Base de cotización** = `min(grossAnnual, maxAnnualBase)` (y ≥ minAnnualBase).
2. **Cotización empresa** = base × (suma tipos empresa + atEpDefaultRate). **Cotización trabajador** = base × suma tipos trabajador.
3. **Valor generado (coste empresa)** = `grossAnnual + cotización empresa`.
4. **IRPF** (estimación):
   - Rendimiento neto del trabajo = `grossAnnual − cotización trabajador − otherDeductibleExpenses − reducción art.20`.
   - Base liquidable ≈ rendimiento neto (MVP: sin rentas del ahorro).
   - Cuota = aplicar **escala estatal + escala autonómica de `region`** a la base, **menos** el resultado de aplicar esas escalas al **mínimo personal y familiar** (`personalMinimum` + mínimos por hijos). *Método del Manual de Renta.*
   - `irpf = max(0, cuota)`.
5. **Neto** = `grossAnnual − cotización trabajador − irpf`.
6. **Consumo** = `max(0, neto − monthlySavings × 12)`.
7. **IVA** = consumo × `vatEffectiveRate`; **IIEE** = consumo × `exciseEffectiveRate`.
8. **Total al Estado** = empresa + trabajador + IRPF + IVA + IIEE.
9. **Tipo efectivo sobre el valor** = total / valor generado.
10. **Reparto en gasto**: para cada función COFOG, `amount_i = totalToState × (function.amount / spending.total)`; `pct_i = function.amount / spending.total`. Destacar `highlight`.

Requisitos: funciones **puras y testeadas**; redondeo solo en presentación; sin dependencias de UI.

## 9.5 Serialización de URL (`src/lib/url/`)
- `encodeInput(input): string` y `decodeInput(params): CalculatorInput` con valores por defecto y validación (clamp de rangos).
- Claves cortas y estables: `g` (gross), `r` (region), `c` (children), `j` (joint 0/1), `s` (savings), `y` (year). Ej.: `/resultado?g=30000&r=MAD&c=0&j=0&s=200`.

## 9.6 Inventario de rutas/pantallas
| Ruta | Acceso | Renderiza | Estados |
|---|---|---|---|
| `/` | público | Landing + CTA + ejemplo precargado | — |
| `/calcular` | público | Formulario 3+1 preguntas (isla React) | validación inline; vacío con placeholders |
| `/resultado` | público | Recaudación (Sankey) + Gasto (Treemap/Barras) desde query params | vacío→redirige a ejemplo; ahorro≥neto→IVA 0; CCAA foral→aviso |
| `/metodologia` | público | Método, supuestos, límites (MDX) | — |
| `/fuentes` | público | Lista de `SourceRef` con enlaces y año | — |
| `/sobre` | público | Qué es, disclaimer "estimación, no asesoramiento" | — |

Componentes clave: `CalculatorForm`, `RecaudacionSankey`, `GastoTreemap`, `ResultSummaryCards`, `AccessibleDataTable` (alternativa textual de cada gráfico), `SourceLink`/`Tooltip`.

## 9.7 Criterios de aceptación por feature MVP
- **Calculador (3+1 preguntas):** con bruto 30.000 €, Madrid, 0 hijos, ahorro 200 €/mes, el resultado muestra valor generado, cotización empresa, cotización trabajador, IRPF, IVA, IIEE y neto coherentes y dentro de rangos esperados; cambiar de CCAA cambia el IRPF; ahorro ≥ neto ⇒ IVA = 0.
- **Cascada de recaudación:** el Sankey suma exactamente `valueGenerated` (entradas = salidas); existe tabla accesible equivalente.
- **Desglose de gasto:** las 10 funciones suman `totalToState` (±1 € por redondeo); intereses de deuda y pensiones aparecen destacados; cada función muestra € "tuyos" y %.
- **Fuentes/metodología:** cada parámetro fiscal y de gasto enlaza a su `SourceRef` oficial; la página `/fuentes` lista todas con URL y año.
- **Compartir:** copiar la URL y abrirla en limpio reproduce exactamente el mismo resultado.
- **Datos:** tests Zod/Vitest verifican que `functions` suma `total` y que existen las 19 CCAA; el motor pasa los casos de prueba documentados.
- **Accesibilidad/responsive:** navegable por teclado, contraste AA, gráficos con tabla alternativa, usable en móvil.

## 9.8 Secuencia de construcción (hitos)
1. **Scaffold**: Astro + React + Tailwind + TS estricto + ESLint/Prettier + Vitest + CI (typecheck/test/build) + deploy estático.
2. **Datos + validación**: ficheros `TaxParams` 2025 y `SpendingData` 2024 (Apéndice A) + esquemas Zod + tests de sumas/completitud.
3. **Motor de cálculo** (§9.4) con tests (casos conocidos por CCAA y tramos).
4. **Serialización URL** (§9.5) + tests round-trip.
5. **Formulario** `/calcular` (isla React) con validación y ejemplo precargado.
6. **Resultado – recaudación**: Sankey + tarjetas resumen + tabla accesible.
7. **Resultado – gasto**: Treemap/Barras COFOG con destacados + tabla accesible.
8. **Contenido**: `/metodologia`, `/fuentes`, `/sobre` (MDX) enlazando cada cifra a su fuente.
9. **Pulido**: estados vacío/error, responsive, accesibilidad AA, analítica sin cookies, OG estática, disclaimers.

## 9.9 Fuera de alcance del build (no hacer)
Autónomos; rentas de capital/ahorro; deducciones personales/autonómicas específicas; IRPF foral exacto; cuentas/login/BD; backend; ajuste de consumo por cesta; comparativas entre CCAA/años/países; imagen OG dinámica. (Todo ello es Fase 2+.)

---

## Fuentes oficiales (resumen)
- **Cotizaciones SS 2025** — Orden PJC/178/2025, BOE-A-2025-3780. https://www.boe.es/eli/es/o/2025/02/25/pjc178/con
- **IRPF 2025 (escalas, mínimos, reducciones)** — AEAT, Manual Práctico Renta 2025. https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025.html
- **Recaudación tributaria 2024** — AEAT, Informe Anual de Recaudación Tributaria 2024. https://sede.agenciatributaria.gob.es/Sede/estadisticas/recaudacion-tributaria/informe-anual/ejercicio-2024/resumen.html
- **Tipos efectivos (IVA/consumo)** — AEAT, Informe Anual de Recaudación. 
- **Gasto AAPP por función (COFOG) 2024** — IGAE/Hacienda. https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Documents/AAPP_A/Funcional%202020-2024.pdf
- **Cotizaciones sociales totales 2024** — Seguridad Social / IGAE.
