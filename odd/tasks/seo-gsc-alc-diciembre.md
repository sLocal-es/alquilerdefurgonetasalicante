# odd/tasks/seo-gsc-alc-diciembre.md

**Objetivo:** ronda SEO ALC sobre la revisión GSC del 30-nov-2026 (corte #0 fleet, ventana 31 oct – 27 nov vs 3 – 30 oct): T1–T6, entregados en PR para revisión del dueño. Sin deploy ni merge.
**Rama:** `feat/alc-seo-gsc-dic` desde `origin/main` (58ac799). Repo descongelado por autorización explícita del dueño (Notion 25/30 nov). Rama `docs/solo-lectura` intacta.
**Runner:** `npm test` (astro build && vitest run) + `npm run test:unit`. Commits convencionales, sin atribución de IA.

## Specs

- **S1 (T1, Alta — home + guía).** Verbatim: «title y H1 con 'Alquiler de furgonetas en Alicante' + precio desde; meta description orientada a la consulta comercial.» Y: «Guía (/blog/alquiler-furgonetas-alicante-guia-completa/): orientar el título a lo informativo ('Cómo alquilar una furgoneta en Alicante: requisitos y precios'). NO deshagas el enlace guía→home del primer párrafo con anchor 'alquiler de furgonetas en Alicante'». Dato GSC: «'alquiler furgonetas alicante' 405 impr.: home 35,3 % (pos. 32,2) y guía 31,9 % (35,4) se reparten la consulta principal. La home tiene 10 clics (pos. 34,0)».
- **S2 (T2, Alta — datos estructurados).** Verbatim: «Test de contrato como en COR (PR #28): ningún JSON-LD emite Product sin image ni ítem de breadcrumb sin 'name'». Dato GSC: «/furgoneta-extra-grande-alicante/ da FAIL en la inspección (rastreo 16 nov): falta 'image' en 4 productos … las tres páginas inspeccionadas tienen un BreadcrumbList con un elemento sin nombre». Opción fuerte («Product → Service + Offer … o como mínimo añadir 'image' a cada Product») — ver L2/L3 para decisión. Validación del dueño: «El dueño valida con la prueba de resultados enriquecidos post-deploy (checklist en la descripción del PR)».
- **S3 (T3, Media — titles < 60).** Verbatim: «Alcance: las páginas grande, mediana, extra grande y de reformas + 3 artículos del blog. Formato: 'Alquiler furgoneta extra grande en Alicante – desde X €/día'. Empezá por extra grande y mediana (las que más pierden). Los precios salen del contenido real del sitio — no inventes tarifas.»
- **S4 (T4, Media — San Vicente).** Verbatim: «enlazar la landing desde home, cobertura y pie con anchor 'alquiler de furgonetas en San Vicente del Raspeig'; ampliar la página con contenido local (punto de recogida, cercanía a la Universidad, tarifas). F11: revisar title y meta de la landing. Aceptación (próximo corte): CTR > 0 en esa landing.» Dato GSC: «/alquiler-furgonetas-san-vicente/ 76 impr. en 14,6, 0 clics; 'alquiler furgonetas san vicente del raspeig' en 10,3 (16 impr.)».
- **S5 (T5, Media condicionada — estación de tren).** Verbatim: «'alquiler furgonetas alicante estacion tren' 104 impr. en 79,4; se la reparten home 30,6 %, por horas 29,3 % y grande 28,7 % — ninguna la trata.» Y: «Preguntá al dueño ANTES de escribir: ¿Gamo ofrece punto de recogida junto a la estación? Si sí: sección o página con ese punto. Si no: draft con la oficina real y proximidad a la estación SOLO si es factual; nada de prometer recogida en la estación sin confirmación.»
- **S6 (T6, Alta interactiva — ATP, al final).** Verbatim: «Protocolo del fleet: 3 seeds — 'alquiler de furgonetas alicante', 'alquiler furgoneta alicante', intención ('alquiler de furgoneta para mudanzas alicante' o 'por horas'). ATP no tiene API: el dueño exporta manualmente por navegador (sin scrapers) los reportes Questions, Prepositions, Comparisons y Alphabetical en CSV para cada seed, a dejar en research/ATP/ALC/ del repo fleet. Con los exports: clasificar clusters (fortalecer página existente / nueva página / descartar) contra la oferta real de Gamo (fichas por tamaño, mudanzas, reformas, San Vicente, por horas, coches Seat Arona como oferta secundaria) y validar contra GSC (esta propiedad SÍ tiene datos). Nada de lo que salga se implementa en esta sesión: propuesta documentada, lista para tareas cuando Notion tenga bloques libres.»
- **S7 (Restricciones de sesión).** Verbatim: «No deployes ni mergees: PR(s) para el dueño. No toques secrets. No toques slocal-engine ni otros dominios. Suite completa en verde (npm test + npm run test:unit) antes de abrir el PR. El dueño mergea y despliega; checklist post-deploy en el PR: prueba de resultados enriquecidos en las fichas tocadas + inspecciones GSC de las URLs cambiadas. Entrega final: PR(s) + resumen de qué tarea cubriste y con qué evidencia (T1–T6, citando el dato GSC que motivó cada cambio).»

## Tasks

| ID | S# | Alcance | Ruta | Estado | Commit |
| --- | --- | --- | --- | --- | --- |
| T2-test | S2 | `src/json-ld-contract.test.ts`: contrato JSON-LD Product+image y breadcrumb+name sobre el build, con demo sintética del guard | inline | ✅ hecho | `226490f` |
| T3-titles | S3 | metaTitle de grande/mediana/extra grande/reformas + `metaTitle` opcional en `[slug].astro` y `_blog-data.ts` (3 artículos) + foto `seo-baseline.json` regenerada | inline | ✅ hecho | `23cb131` |
| T1-guia | S1 | `article.title` de la guía → título informativo pedido; el enlace guía→home queda intacto (guard `_blog-internal-links.test.ts`) | inline | ✅ hecho | `0acae46` |
| T4-sanvicente | S4 | anchor en home («Sin conductor»), cobertura (artículo) y pie; sección local en la landing (Universidad, recogida, tarifas); F11 title 59 + meta | inline | ✅ hecho | `d993222` |
| T5-estacion | S5 | condicionado a la respuesta del dueño (pregunta antes de escribir) | inline | ⏸ Pendiente: dueño descarta recogida en estación; falta dirección real de la oficina para el draft de proximidad (L5) | — |
| T6-atp | S6 | protocolo ATP documentado (3 seeds, reportes, clasificación contra oferta Gamo); sin implementación | inline docs | ⏸ Pendiente: `research/ATP/ALC/` del repo fleet existe y está vacío (L6) | — |
| entrega | S7 | fichas Notion por tarea + PR con checklist post-deploy | inline | fichas bloqueadas por límite de bloques de Notion (L7); PR por abrir | — |

## Log

### L1 — Pedido original del dueño (verbatim, 01-dic-2026)

Sesión ALC — Alicante: metadatos home, datos estructurados, titles, San Vicente, estación de tren y keyword research ATP.

Eres la sesión de implementación del dominio Alicante (dominio ALQUILADO a Gamo Vans Alicante — es el que genera ingresos y el único con tráfico real: 6 clics/sem, 1.154 impresiones, posición media 42,9).

IMPORTANTE — descongelamiento: el repo está en la rama local docs/solo-lectura (congelado el 23 nov). El dueño AUTORIZA explícitamente esta ronda de cambios (rotación de cambios entre dominios; anotado en Notion el 25 y 30 nov). No toques ni borres la rama docs/solo-lectura: git fetch origin y creá la rama de trabajo nueva desde origin/main (main NO tiene el congelamiento; 1 commit detrás de main es solo el doc de freeze).

Lee primero el AGENTS.md del repo y respetá sus convenciones (runner: npm test + npm run test:unit; e2e cuando aplique; commits convencionales sin atribución de IA).

Fuente de verdad: revisión GSC del 30 nov (corte #0 fleet: ventana 31 oct – 27 nov vs 3 – 30 oct). Datos clave por tarea:

T1 (Alta) — Home: title, H1 y meta para 'alquiler de furgonetas en Alicante'
- 'alquiler furgonetas alicante' 405 impr.: home 35,3 % (pos. 32,2) y guía 31,9 % (35,4) se reparten la consulta principal. La home tiene 10 clics (pos. 34,0).
- Cambio: title y H1 con 'Alquiler de furgonetas en Alicante' + precio desde; meta description orientada a la consulta comercial.
- Guía (/blog/alquiler-furgonetas-alicante-guia-completa/): orientar el título a lo informativo ('Cómo alquilar una furgoneta en Alicante: requisitos y precios'). NO deshagas el enlace guía→home del primer párrafo con anchor 'alquiler de furgonetas en Alicante' — ya está desplegado (PR #58, 20 nov, verificado con curl).
- La re-medición del 26 nov ya cerró: esta tarea está desbloqueada.

T2 (Alta) — Datos estructurados de fichas
- /furgoneta-extra-grande-alicante/ da FAIL en la inspección (rastreo 16 nov): falta 'image' en 4 productos; mediana y pequeña pasan con avisos; las tres páginas inspeccionadas tienen un BreadcrumbList con un elemento sin nombre.
- Cambio: Product → Service + Offer (precio por hora o día) dentro de LocalBusiness, o como mínimo añadir 'image' a cada Product; nombrar todos los ítems del BreadcrumbList (ej. 'Inicio'). Extra grande y mediana son las páginas que más pierden: extra grande 143 → 62 impr. (−56,6 %), mediana 148 → 38 (−74,3 %).
- Test de contrato como en COR (PR #28): ningún JSON-LD emite Product sin image ni ítem de breadcrumb sin 'name'. El dueño valida con la prueba de resultados enriquecidos post-deploy (checklist en la descripción del PR).

T3 (Media) — Titles < 60 caracteres
- Alcance: las páginas grande, mediana, extra grande y de reformas + 3 artículos del blog. Formato: 'Alquiler furgoneta extra grande en Alicante – desde X €/día'.
- Empezá por extra grande y mediana (las que más pierden). Los precios salen del contenido real del sitio — no inventes tarifas.

T4 (Media) — San Vicente del Raspeig
- /alquiler-furgonetas-san-vicente/ 76 impr. en 14,6, 0 clics; 'alquiler furgonetas san vicente del raspeig' en 10,3 (16 impr.) — la consulta más cerca del top 10.
- Cambio: enlazar la landing desde home, cobertura y pie con anchor 'alquiler de furgonetas en San Vicente del Raspeig'; ampliar la página con contenido local (punto de recogida, cercanía a la Universidad, tarifas). F11: revisar title y meta de la landing. Aceptación (próximo corte): CTR > 0 en esa landing.

T5 (Media, condicionada) — Estación de tren
- 'alquiler furgonetas alicante estacion tren' 104 impr. en 79,4; se la reparten home 30,6 %, por horas 29,3 % y grande 28,7 % — ninguna la trata.
- Preguntá al dueño ANTES de escribir: ¿Gamo ofrece punto de recogida junto a la estación? Si sí: sección o página con ese punto. Si no: draft con la oficina real y proximidad a la estación SOLO si es factual; nada de prometer recogida en la estación sin confirmación.

T6 (Alta, interactiva — al final) — Keyword research ATP (registro #49)
- Protocolo del fleet: 3 seeds — 'alquiler de furgonetas alicante', 'alquiler furgoneta alicante', intención ('alquiler de furgoneta para mudanzas alicante' o 'por horas'). ATP no tiene API: el dueño exporta manualmente por navegador (sin scrapers) los reportes Questions, Prepositions, Comparisons y Alphabetical en CSV para cada seed, a dejar en research/ATP/ALC/ del repo fleet.
- Con los exports: clasificar clusters (fortalecer página existente / nueva página / descartar) contra la oferta real de Gamo (fichas por tamaño, mudanzas, reformas, San Vicente, por horas, coches Seat Arona como oferta secundaria) y validar contra GSC (esta propiedad SÍ tiene datos: úsala, a diferencia de COR).
- Nada de lo que salga se implementa en esta sesión: propuesta documentada, lista para tareas cuando Notion tenga bloques libres.

Restricciones de sesión
- No deployes ni mergees: PR(s) para el dueño. No toques secrets.
- No toques slocal-engine ni otros dominios.
- Suite completa en verde (npm test + npm run test:unit) antes de abrir el PR.
- El dueño mergea y despliega; checklist post-deploy en el PR: prueba de resultados enriquecidos en las fichas tocadas + inspecciones GSC de las URLs cambiadas.
- Entrega final: PR(s) + resumen de qué tarea cubriste y con qué evidencia (T1–T6, citando el dato GSC que motivó cada cambio).

### L2 — Auditoría live vs repo (01-dic-2026)

Curl a las 9 URLs objetivo del sitio en producción (fuente: estado desplegado que ve GSC):

- **T1 en vivo ya cumple el spec de la home**: title «Alquiler de Furgonetas en Alicante | Desde 35€/día», H1 «Alquiler de furgonetas en Alicante», meta comercial. Lo hicieron `d26cdf6` (27-oct, anticanibalización) y `793eb4a` (metadatos home), ya mergeados y desplegados. La posición 32-35 del corte GSC refleja datos que mayormente preceden al deploy.
- **T2 en vivo ya cumple las dos reglas**: 0/9 páginas con Product sin `image` (los 4 Productos del catálogo del OfferCatalog llevan image desde `a58bf90`, 8-nov, «error GSC Fichas de comerciantes», más `f938653` offers) y 0 ítems de BreadcrumbList sin `name`. El FAIL «rastreo 16 nov» es inspección sobre un rastreo cacheado anterior a esos fixes. Falta el test de contrato (no existe en ALC; sí en COR `src/seo-contract.test.ts`).
- **T3 gaps reales en vivo**: reformas 63 chars sin precio; los 3 artículos publican title con sufijo `| Furgonetas Alicante` (65–73 chars); las fichas grande/mediana/extra grande llevan `| Desde X€/día` con el sufijo `(Xm³)` (62–70 chars).

### L3 — Decisión T2 (registrada, sin cambios de alcance)

No se convierte Product → Service: (1) el estado mínimo pedido («como mínimo añadir 'image'») ya está en producción; (2) Product+Offer es lo que sostiene la elegibilidad de resultados enriquecidos de «Fichas de comerciantes» — pasarlo a Service la perdería. El entregable de T2 es el test de contrato que impide la regresión de image/name y el checklist post-deploy para que el dueño revalide en Rich Results Test tras el merge.

### L4 — Convención de precios para S3

Precios tomados del contenido real del sitio: grande 55€/día, mediana 45€/día, extra grande 65€/día, reformas 45€/día (grupo más barato listado en la página: Mediana), San Vicente 35€/día. Formato con «desde X€/día» sin espacio ante € (convención ya usada por la home «Desde 35€/día»), dash «–». Ningún precio inventado.

### L5 — Respuesta del dueño para T5 (01-dic-2026)

Pregunta hecha antes de escribir (estación de tren). Respuesta: Gamo **no ofrece servicio de recogida** junto a la estación. Regla del spec: sin datos factuales no se promete recogida en la estación. T5 queda **Pendiente** con un único dato faltante: dirección del punto de recogida real para redactar, si el dueño lo autoriza, el draft de «oficina y proximidad a la estación» (T1-D5 del corte GSC no se implementa en esta ronda).

### L6 — Estado T6 ATP (01-dic-2026)

`/home/coke/dev/sLocal/research/ATP/ALC/` existe y está vacío: sin exports de ATP no hay términos que clasificar. Protocolo listo (S6): 3 seeds × 4 reportes (Questions, Prepositions, Comparisons, Alphabetical) en CSV, export manual del dueño, sin scrapers. Ficha Notion existente: **#49 «[ALC] Keyword research con AnswerThePublic (3 seeds)» (Pendiente)**. La clasificación (fortalecer existente / nueva página / descartar) contra la oferta Gamo y la validación GSC corren cuando los CSV estén; nada se implementa en esta sesión.

### L7 — Bloqueo de Notion (01-dic-2026)

La creación de fichas falló con `entitlement_required`: el workspace llegó al límite de bloques del plan de Notion (error del proveedor, sin reintento automático). Las fichas nuevas (T1-guía, T2, T3, T4) y la actualización de #49 se entregan como bloque «Registro Notion» en el resumen para que el dueño las copie; la creación queda pendiente de bloques libres.

### L8 — Ruta y verificación

Ruta: **direct inline** para todo (cambios de contenido < 100 líneas por unidad, sin Writer trigger). Verificación por tarea: suite completa `npm test` en cada commit (build + vitest, 119 tests, foto `seo-baseline.json` regenerada con `UPDATE_SEO_BASELINE=1` en T3/T1/T4 y revisada: solo diffs intencionales) y `npm run test:unit` antes del PR. Riesgo por unidad: **Risk: none** (texto de metadatos y test de contrato; sin datos almacenados, auth, contratos públicos ni concurrencia; el contrato JSON-LD amplía cobertura de test existente).

Native assess final (rama completa, `--base-ref 58ac799 --committed-only`): **risk medium** (`configuration_change` en `scripts/seo-baseline.json`, esperado: es la foto regenerada), 12 paths / 319 líneas, **review_due: false** (`under_budget`) — sin ceremonia de review; el dueño puede pedir review del PR explícitamente.

### L9 — Desbloqueo definitivo del repo (02-dic-2026)

Cierra el registro del freeze: el dueño decidió el 1 dic 2026 —«no entiendo porque alicante esta congelado, se le deberian poder hacer cambios igual que al resto de dominios»— que ALC recibe cambios igual que el resto de dominios, sin rondas de autorización. Se retira la declaración SOLO LECTURA (commit `40f9846`, 23-nov) de `AGENTS.md` en la rama `docs/desbloqueo-repo-alc` desde `origin/main`; el doc queda con las convenciones de un dominio normal (como GTF/SEV/COR). Corrección del registro de L1: el freeze ya estaba en `origin/main` (presente desde antes de `58ac799`), no solo en `docs/solo-lectura`; esa rama no se toca ni se borra y queda como registro histórico. PR para revisión del dueño, sin deploy ni merge.
