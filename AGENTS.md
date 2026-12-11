# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Desarrollo de API REST para catálogo de productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura por capas con puertos y adaptadores: dominio sin dependencias de Express, casos de uso en aplicación, adaptadores HTTP y de persistencia en infraestructura, y composition root para el cableado. |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de endpoints y modelo de datos**: Contrato documentado de GET /products y GET /products/:id, modelo Product y un servicio ProductCatalog ejecutable que materializa las reglas de consulta del catálogo.
- **Fase 2 — Implementación de endpoints y validación de entrada**: Código implementado para los endpoints y validación de entrada.
- **Fase 3 — Manejo centralizado de errores**: Código implementado para el manejo centralizado de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/services/product-catalog.ts` — La pieza p1 (Orquestación de reglas de aplicación detrás de puertos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/product-controller.ts` — La pieza p2 (Adaptación de endpoints Express a puertos de aplicación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-request-validator.ts` — La pieza p3 (Validación y normalización de entradas sin acoplamiento HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/in-memory-product-repository.ts` — La pieza p4 (Implementación de un adaptador de persistencia sustituible, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/http-error-mapper.ts` — La pieza p5 (Traducción segura y consistente de errores de aplicación, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middleware/http-error-handler.ts` — La pieza p6 (Integración del manejo centralizado como middleware Express, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de endpoints y modelo de datos | Orquestación de reglas de aplicación detrás de puertos | `src/application/services/product-catalog.ts:ProductCatalog` | El contrato identifica las rutas, los parámetros limit y offset, el identificador de producto, el modelo Product y las respuestas de éxito y error.; ProductCatalog lista productos y obtiene un producto por identificador sin conocer detalles HTTP ni de almacenamiento.; Un producto ausente produce ProductNotFoundError y un fallo del repositorio produce CatalogUnavailableError sin filtrar su causa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de endpoints y validación de entrada | Adaptación de endpoints Express a puertos de aplicación | `src/infrastructure/http/controllers/product-controller.ts:ProductController` | GET /products y GET /products/:id delegan en los puertos de aplicación y devuelven respuestas JSON con estado 200 cuando la operación es válida.; Los parámetros de paginación y los identificadores inválidos se rechazan antes de consultar el catálogo.; Los errores de validación y de aplicación se entregan a next sin construir respuestas de error dentro del controlador.; El repositorio en memoria implementa ProductRepository y puede sustituirse sin modificar el núcleo ni los endpoints. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de endpoints y validación de entrada | Validación y normalización de entradas sin acoplamiento HTTP | `src/application/services/product-request-validator.ts:ProductRequestValidator` | GET /products y GET /products/:id delegan en los puertos de aplicación y devuelven respuestas JSON con estado 200 cuando la operación es válida.; Los parámetros de paginación y los identificadores inválidos se rechazan antes de consultar el catálogo.; Los errores de validación y de aplicación se entregan a next sin construir respuestas de error dentro del controlador.; El repositorio en memoria implementa ProductRepository y puede sustituirse sin modificar el núcleo ni los endpoints. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de endpoints y validación de entrada | Implementación de un adaptador de persistencia sustituible | `src/infrastructure/persistence/in-memory-product-repository.ts:InMemoryProductRepository` | GET /products y GET /products/:id delegan en los puertos de aplicación y devuelven respuestas JSON con estado 200 cuando la operación es válida.; Los parámetros de paginación y los identificadores inválidos se rechazan antes de consultar el catálogo.; Los errores de validación y de aplicación se entregan a next sin construir respuestas de error dentro del controlador.; El repositorio en memoria implementa ProductRepository y puede sustituirse sin modificar el núcleo ni los endpoints. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Manejo centralizado de errores | Traducción segura y consistente de errores de aplicación | `src/application/services/http-error-mapper.ts:HttpErrorMapper` | ValidationError, ProductNotFoundError, CatalogUnavailableError y los errores desconocidos se traducen respectivamente a respuestas 400, 404, 503 y 500.; Las respuestas de error conservan un código estable e identificador de correlación, pero no incluyen stack traces, causas internas ni mensajes sensibles.; El middleware Express emite una única respuesta JSON y delega en next cuando las cabeceras ya fueron enviadas. | — | — |
| f3 — Manejo centralizado de errores | Integración del manejo centralizado como middleware Express | `src/infrastructure/http/middleware/http-error-handler.ts:HttpErrorHandler` | ValidationError, ProductNotFoundError, CatalogUnavailableError y los errores desconocidos se traducen respectivamente a respuestas 400, 404, 503 y 500.; Las respuestas de error conservan un código estable e identificador de correlación, pero no incluyen stack traces, causas internas ni mensajes sensibles.; El middleware Express emite una única respuesta JSON y delega en next cuando las cabeceras ya fueron enviadas. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Archivos que la arquitectura declara (1 de 28)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `src/acceptance/f3.test.ts`

### Presentes (29)

- `package.json`
- `tsconfig.json`
- `src/domain/models/validation.ts`
- `src/domain/models/product.ts`
- `src/domain/errors/product-not-found-error.ts`
- `src/domain/errors/catalog-unavailable-error.ts`
- `src/domain/errors/duplicate-product-name-error.ts`
- `src/application/models/http-error-response.ts`
- `src/application/services/product-catalog.ts`
- `src/infrastructure/http/controllers/product-controller.ts`
- `src/application/services/product-request-validator.ts`
- `src/infrastructure/persistence/in-memory-product-repository.ts`
- `src/application/services/http-error-mapper.ts`
- `src/infrastructure/http/middleware/http-error-handler.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/application/models/product-input.ts`
- `src/application/ports/product-repository.ts`
- `src/application/ports/catalog-queries.ts`
- `src/application/ports/request-validator.ts`
- `src/application/ports/product-input-validator.ts`
- `src/application/ports/product-writer.ts`
- `src/application/services/product-payload-validator.ts`
- `src/application/services/product-write-service.ts`
- `src/infrastructure/http/controllers/product-write-controller.ts`
- `src/application/ports/error-responder.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain/models` (presente)
- `src/domain/errors` (presente)
- `src/application/models` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/middleware` (presente)
- `src/infrastructure/http/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura por capas con puertos y adaptadores: dominio sin dependencias de Express, casos de uso en aplicación, adaptadores HTTP y de persistencia en infraestructura, y composition root para el cableado.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
