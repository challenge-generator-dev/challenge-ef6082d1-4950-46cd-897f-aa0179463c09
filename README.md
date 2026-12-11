# Desarrollo de API REST para catálogo de productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los nombres de productos no pueden ser duplicados y los precios no pueden ser negativos. El sistema debe manejar errores de validación y proporcionar respuestas adecuadas.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22, TypeScript 5.7

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de endpoints y modelo de datos

**Objetivo:** Definir los endpoints necesarios para exponer el catálogo de productos y el modelo de datos correspondiente.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Documentar parámetros, representaciones y respuestas 200, 400, 404, 500 y 503, manteniendo el mismo contrato en la especificación y en las pruebas.
- Implementar ProductCatalog detrás del puerto ProductRepository, sin referencias a Express ni a un mecanismo de persistencia concreto.
- Verificar ProductCatalog con un doble de ProductRepository, incluidos catálogo vacío, producto inexistente y fallo del colaborador.

**Entregable:** Contrato documentado de GET /products y GET /products/:id, modelo Product y un servicio ProductCatalog ejecutable que materializa las reglas de consulta del catálogo.

<details>
<summary>Pistas de conocimiento</summary>

- Considera las reglas de negocio para validar la entrada de datos.
- Piensa en cómo estructurar los endpoints para que sean intuitivos y seguidos de las mejores prácticas de REST.

</details>

### Fase 2: Implementación de endpoints y validación de entrada

**Objetivo:** Implementar los endpoints definidos y asegurar que la validación de entrada se realice correctamente.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar los endpoints para listar, crear, actualizar y eliminar productos.
- Asegurar que la validación de entrada se realice correctamente para evitar nombres duplicados y precios negativos.

**Entregable:** Código implementado para los endpoints y validación de entrada.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza middleware para validar la entrada de datos.
- Considera cómo manejar los errores de validación de manera centralizada.

</details>

### Fase 3: Manejo centralizado de errores

**Objetivo:** Implementar un manejo centralizado de errores para los endpoints.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar un middleware para manejar los errores de manera centralizada.
- Asegurar que los errores de validación y otros errores se manejen de manera consistente y se devuelvan respuestas adecuadas al cliente.

**Entregable:** Código implementado para el manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo estructurar las respuestas de error para que sean útiles para el cliente.
- Piensa en cómo manejar diferentes tipos de errores de manera consistente.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cómo se utilizan en este reto?
- **paraQueSirve**: ¿Para qué sirven los endpoints REST en el contexto de este reto?
- **comoSeUsa**: ¿Cómo se implementan y utilizan los endpoints REST en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al implementar endpoints REST y cómo se manejan en este reto?
- **queDecisionesImplica**: ¿Qué decisiones implica el manejo centralizado de errores en este reto?

## Criterios de Evaluacion

- Definición correcta de endpoints y modelo de datos.
- Implementación correcta de endpoints y validación de entrada.
- Manejo centralizado de errores implementado correctamente.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
