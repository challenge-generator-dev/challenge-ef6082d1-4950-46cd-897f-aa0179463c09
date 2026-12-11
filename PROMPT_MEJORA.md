# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/services/product-catalog.ts` — La pieza p1 (Orquestación de reglas de aplicación detrás de puertos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/product-controller.ts` — La pieza p2 (Adaptación de endpoints Express a puertos de aplicación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-request-validator.ts` — La pieza p3 (Validación y normalización de entradas sin acoplamiento HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/in-memory-product-repository.ts` — La pieza p4 (Implementación de un adaptador de persistencia sustituible, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/http-error-mapper.ts` — La pieza p5 (Traducción segura y consistente de errores de aplicación, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middleware/http-error-handler.ts` — La pieza p6 (Integración del manejo centralizado como middleware Express, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `src/acceptance/f3.test.ts`

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Desarrollo de API REST para catálogo de productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de endpoints y modelo de datos — objetivo: Definir los endpoints necesarios para exponer el catálogo de productos y el modelo de datos correspondiente. — entregable (NO resolver): Contrato documentado de GET /products y GET /products/:id, modelo Product y un servicio ProductCatalog ejecutable que materializa las reglas de consulta del catálogo.
- Fase 2: Implementación de endpoints y validación de entrada — objetivo: Implementar los endpoints definidos y asegurar que la validación de entrada se realice correctamente. — entregable (NO resolver): Código implementado para los endpoints y validación de entrada.
- Fase 3: Manejo centralizado de errores — objetivo: Implementar un manejo centralizado de errores para los endpoints. — entregable (NO resolver): Código implementado para el manejo centralizado de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/validation.ts ===
/**
 * Representa una incidencia concreta detectada durante la validación de una
 * entrada. El campo permite que el consumidor identifique qué dato debe corregir.
 */
export interface ValidationIssue {
  field: string;
  message: string;
  code?: string;
}

/**
 * Resultado uniforme para las validaciones de dominio y de aplicación.
 * Una validación exitosa siempre contiene una colección de incidencias vacía.
 */
export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

/**
 * Construye un resultado exitoso sin compartir estado mutable entre llamadas.
 */
export function validResult(): ValidationResult {
  return {
    valid: true,
    issues: [],
  };
}

/**
 * Construye un resultado fallido y copia las incidencias para evitar que el
 * llamador pueda modificar posteriormente la colección original.
 */
export function invalidResult(
  issues: Iterable<ValidationIssue>,
): ValidationResult {
  const collectedIssues = Array.from(issues, (issue) => {
    const copy: ValidationIssue = {
      field: issue.field,
      message: issue.message,
    };

    if (issue.code !== undefined) {
      copy.code = issue.code;
    }

    return copy;
  });

  return {
    valid: false,
    issues: collectedIssues,
  };
}

/**
 * Combina varios resultados conservando el orden de sus incidencias.
 */
export function mergeValidationResults(
  ...results: ValidationResult[]
): ValidationResult {
  const issues = results.flatMap((result) => result.issues);

  if (issues.length === 0) {
    return validResult();
  }

  return invalidResult(issues);
}

/**
 * Permite consultar el estado de un resultado sin repetir la comprobación de
 * la colección en cada consumidor.
 */
export function hasValidationIssues(result: ValidationResult): boolean {
  return !result.valid || result.issues.length > 0;
}

// === ARCHIVO: src/domain/models/product.ts ===
import {
  ValidationIssue,
  ValidationResult,
  invalidResult,
  validResult,
} from './validation';

/**
 * Representación del producto expuesta por el catálogo.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

/**
 * Atributos modificables de un producto; el identificador se administra por
 * separado dentro del dominio.
 */
export type ProductAttributes = Pick<Product, 'name' | 'price' | 'stock'>;

export const PRODUCT_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
export const PRODUCT_ID_REGEX = PRODUCT_ID_PATTERN;

/**
 * La normalización evita que diferencias de espacios produzcan nombres que
 * parecen distintos aunque funcionalmente representen el mismo producto.
 */
export function normalizeProductName(name: string): string {
  return name.trim();
}

export const normalizeName = normalizeProductName;

export function isValidProductId(value: unknown): value is string {
  return typeof value === 'string' && PRODUCT_ID_PATTERN.test(value);
}

export function isValidProductName(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export const isValidName = isValidProductName;

export function isValidPrice(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function isValidStock(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    Number.isInteger(value) &&
    value >= 0
  );
}

/**
 * Valida únicamente los atributos de negocio, de modo que pueda reutilizarse
 * tanto al crear como al reemplazar un producto.
 */
export function validateProductAttributes(
  attributes: ProductAttributes,
): ValidationResult {
  if (attributes === null || typeof attributes !== 'object') {
    return invalidResult([
      {
        field: 'product',
        code: 'INVALID_TYPE',
        message: 'Product attributes must be an object',
      },
    ]);
  }

  const issues: ValidationIssue[] = [];
  const name: unknown = attributes.name;
  const price: unknown = attributes.price;
  const stock: unknown = attributes.stock;

  if (typeof name !== 'string') {
    issues.push({
      field: 'name',
      code: 'INVALID_TYPE',
      message: 'Product name must be a string',
    });
  } else if (name.trim().length === 0) {
    issues.push({
      field: 'name',
      code: 'REQUIRED',
      message: 'Product name cannot be empty',
    });
  }

  if (typeof price !== 'number' || !Number.isFinite(price)) {
    issues.push({
      field: 'price',
      code: 'INVALID_TYPE',
      message: 'Product price must be a finite number',
    });
  } else if (price < 0) {
    issues.push({
      field: 'price',
      code: 'OUT_OF_RANGE',
      message: 'Product price cannot be negative',
    });
  }

  if (typeof stock !== 'number' || !Number.isFinite(stock)) {
    issues.push({
      field: 'stock',
      code: 'INVALID_TYPE',
      message: 'Product stock must be a finite number',
    });
  } else if (!Number.isInteger(stock)) {
    issues.push({
      field: 'stock',
      code: 'INVALID_FORMAT',
      message: 'Product stock must be an integer',
    });
  } else if (stock < 0) {
    issues.push({
      field: 'stock',
      code: 'OUT_OF_RANGE',
      message: 'Product stock cannot be negative',
    });
  }

  return issues.length === 0 ? validResult() : invalidResult(issues);
}

/**
 * Comprueba la entidad completa, incluido su identificador.
 */
export function validateProduct(product: Product): ValidationResult {
  if (product === null || typeof product !== 'object') {
    return invalidResult([
      {
        field: 'product',
        code: 'INVALID_TYPE',
        message: 'Product must be an object',
      },
    ]);
  }

  const issues: ValidationIssue[] = [];

  if (!isValidProductId(product.id)) {
    issues.push({
      field: 'id',
      code: 'INVALID_FORMAT',
      message:
        'Product id must contain between 1 and 64 letters, digits, underscores or hyphens',
    });
  }

  issues.push(...validateProductAttributes(product).issues);

  return issues.length === 0 ? validResult() : invalidResult(issues);
}

/**
 * Entrega una copia segura para que los adaptadores no expongan referencias
 * mutables de sus estructuras internas.
 */
export function cloneProduct(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  };
}

// === ARCHIVO: src/domain/errors/product-not-found-error.ts ===
export const PRODUCT_NOT_FOUND_ERROR_CODE = 'PRODUCT_NOT_FOUND';

export interface ProductNotFoundErrorOptions {
  cause?: unknown;
}

/**
 * Error de dominio que indica que el identificador solicitado no corresponde
 * a ningún producto del catálogo.
 */
export class ProductNotFoundError extends Error {
  readonly code = PRODUCT_NOT_FOUND_ERROR_CODE;
  readonly statusCode = 404;
  readonly httpStatus = 404;
  readonly productId: string;
  readonly cause?: unknown;

  constructor(
    productId: string,
    options: ProductNotFoundErrorOptions = {},
  ) {
    const safeProductId =
      typeof productId === 'string' ? productId : String(productId);

    super(`Product "${safeProductId}" was not found`);

    this.name = 'ProductNotFoundError';
    this.productId = safeProductId;
    this.cause = options.cause;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ProductNotFoundError);
    }
  }

  /**
   * Representación segura para logs o respuestas; la causa queda fuera para
   * no filtrar detalles internos de infraestructura.
   */
  toJSON(): {
    code: string;
    message: string;
    productId: string;
  } {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

// === ARCHIVO: src/domain/errors/catalog-unavailable-error.ts ===
export const CATALOG_UNAVAILABLE_ERROR_CODE = 'CATALOG_UNAVAILABLE';
export const DEFAULT_CATALOG_UNAVAILABLE_MESSAGE =
  'The product catalog is temporarily unavailable';

export interface CatalogUnavailableErrorOptions {
  cause?: unknown;
  retryAfterSeconds?: number;
}

/**
 * Error de dominio para fallos temporales del origen del catálogo. Conserva
 * la causa para diagnóstico, pero ofrece una representación pública segura.
 */
export class CatalogUnavailableError extends Error {
  readonly code = CATALOG_UNAVAILABLE_ERROR_CODE;
  readonly statusCode = 503;
  readonly httpStatus = 503;
  readonly retryAfterSeconds?: number;
  readonly cause?: unknown;

  constructor(
    messageOrCause?: string | Error | CatalogUnavailableErrorOptions,
    options: CatalogUnavailableErrorOptions = {},
  ) {
    let resolvedMessage = DEFAULT_CATALOG_UNAVAILABLE_MESSAGE;
    let resolvedOptions: CatalogUnavailableErrorOptions = { ...options };

    if (typeof messageOrCause === 'string') {
      resolvedMessage =
        messageOrCause.trim().length > 0
          ? messageOrCause
          : DEFAULT_CATALOG_UNAVAILABLE_MESSAGE;
    } else if (messageOrCause instanceof Error) {
      resolvedOptions = {
        ...resolvedOptions,
        cause: messageOrCause,
      };
    } else if (
      messageOrCause !== null &&
      typeof messageOrCause === 'object'
    ) {
      resolvedOptions = {
        ...messageOrCause,
        ...resolvedOptions,
      };
    }

    super(resolvedMessage);

    this.name = 'CatalogUnavailableError';
    this.cause = resolvedOptions.cause;

    const retryAfter = resolvedOptions.retryAfterSeconds;
    this.retryAfterSeconds =
      typeof retryAfter === 'number' &&
      Number.isInteger(retryAfter) &&
      retryAfter >= 0
        ? retryAfter
        : undefined;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, CatalogUnavailableError);
    }
  }

  /**
   * Excluye deliberadamente cause y cualquier detalle de infraestructura.
   */
  toJSON(): {
    code: string;
    message: string;
    retryAfterSeconds?: number;
  } {
    const representation: {
      code: string;
      message: string;
      retryAfterSeconds?: number;
    } = {
      code: this.code,
      message: this.message,
    };

    if (this.retryAfterSeconds !== undefined) {
      representation.retryAfterSeconds = this.retryAfterSeconds;
    }

    return representation;
  }
}

// === ARCHIVO: src/domain/errors/duplicate-product-name-error.ts ===
export const DUPLICATE_PRODUCT_NAME_ERROR_CODE = 'DUPLICATE_PRODUCT_NAME';

export interface DuplicateProductNameErrorOptions {
  cause?: unknown;
}

/**
 * Error de dominio que protege la unicidad funcional de los nombres del
 * catálogo. Conserva el nombre conflictivo sin exponerlo como causa interna.
 */
export class DuplicateProductNameError extends Error {
  readonly code = DUPLICATE_PRODUCT_NAME_ERROR_CODE;
  readonly statusCode = 409;
  readonly httpStatus = 409;
  readonly field = 'name';
  readonly productName: string;
  readonly normalizedName: string;
  readonly cause?: unknown;

  constructor(
    productName: string,
    options: DuplicateProductNameErrorOptions = {},
  ) {
    const safeProductName =
      typeof productName === 'string' ? productName.trim() : '';

    super(`A product named "${safeProductName}" already exists`);

    this.name = 'DuplicateProductNameError';
    this.productName = safeProductName;
    this.normalizedName = safeProductName.toLocaleLowerCase();
    this.cause = options.cause;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, DuplicateProductNameError);
    }
  }

  /**
   * Representación segura para consumidores que necesitan serializar el error.
   */
  toJSON(): {
    code: string;
    message: string;
    field: string;
    productName: string;
  } {
    return {
      code: this.code,
      message: this.message,
      field: this.field,
      productName: this.productName,
    };
  }
}

// === ARCHIVO: src/application/models/http-error-response.ts ===
import { ValidationIssue } from '../../domain/models/validation';

export type HttpErrorIssue = ValidationIssue;

/**
 * Cuerpo interno del error HTTP. La causa, la traza y los objetos de dominio
 * nunca forman parte de este contrato.
 */
export interface HttpErrorBody {
  code: string;
  message: string;
  requestId: string;
  issues?: ValidationIssue[];
}

export type HttpErrorDetail = HttpErrorBody;

/**
 * Sobre uniforme utilizado por todos los endpoints para comunicar errores.
 */
export interface HttpErrorResponse {
  error: HttpErrorBody;
}

export interface HttpErrorResponseInput {
  code: string;
  message: string;
  requestId: string;
  issues?: Iterable<ValidationIssue>;
}

/**
 * Reduce una incidencia a los campos públicos admitidos, evitando filtrar
 * propiedades adicionales que pudiera haber agregado una capa interna.
 */
function toPublicIssue(issue: ValidationIssue): ValidationIssue {
  const publicIssue: ValidationIssue = {
    field: issue.field,
    message: issue.message,
  };

  if (issue.code !== undefined) {
    publicIssue.code = issue.code;
  }

  return publicIssue;
}

/**
 * Construye la respuesta y omite la propiedad issues cuando no existen
 * incidencias, manteniendo estable el contrato para los consumidores.
 */
export function createHttpErrorResponse(
  input: HttpErrorResponseInput,
): HttpErrorResponse {
  const body: HttpErrorBody = {
    code: input.code,
    message: input.message,
    requestId: input.requestId,
  };

  if (input.issues !== undefined) {
    const publicIssues = Array.from(input.issues, toPublicIssue);

    if (publicIssues.length > 0) {
      body.issues = publicIssues;
    }
  }

  return {
    error: body,
  };
}

export const buildHttpErrorResponse = createHttpErrorResponse;

// === ARCHIVO: src/application/services/product-catalog.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CatalogUnavailableError } from '../../domain/errors/catalog-unavailable-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import { Product } from '../../domain/models/product';
import { ProductRepository } from '../ports/product-repository';

export interface ProductListQuery {
  limit: number;
  offset: number;
}

export interface ProductListResult {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
}

type RepositoryOperation = (argument: unknown) => unknown;

/**
 * Orquesta las consultas del catálogo sin conocer Express ni el mecanismo de
 * persistencia. La paginación se normaliza aquí para que todos los adaptadores
 * devuelvan el mismo contrato.
 */
export class ProductCatalog {
  constructor(private readonly productRepository: ProductRepository) {}

  async listProducts(query: ProductListQuery): Promise<ProductListResult> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  private resolveRepositoryOperation(
    operationNames: string[],
  ): RepositoryOperation | undefined {
    throw new Error('TODO(reto): resolveRepositoryOperation');
  }

  private toProductListResult(
    rawResult: unknown,
    query: ProductListQuery,
  ): ProductListResult {
    throw new Error('TODO(reto): toProductListResult');
  }

  private normalizePagination(query: ProductListQuery): ProductListQuery {
    throw new Error('TODO(reto): normalizePagination');
  }

  private finiteNumberOr(value: unknown, fallback: number): number {
    throw new Error('TODO(reto): finiteNumberOr');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/product-controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response, Router } from 'express';
import { ProductListQuery as ContractProductListQuery } from '../../../application/models/product-input';
import { CatalogQueries } from '../../../application/ports/catalog-queries';
import { RequestValidator } from '../../../application/ports/request-validator';
import { Product } from '../../../domain/models/product';
import {
  ValidationIssue,
  ValidationResult,
} from '../../../domain/models/validation';

interface ProductListQuery {
  limit: number;
  offset: number;
}

interface ProductListResult {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
}

type PortOperation = (argument: unknown) => unknown;

class RequestValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly httpStatus = 400;
  readonly issues: ValidationIssue[];

  constructor(issues: ValidationIssue[]) {
    super('The request is invalid');
    this.name = 'ValidationError';
    this.issues = issues;
  }
}

/**
 * Adaptador HTTP de las consultas del catálogo. La traducción de errores queda
 * fuera del controlador para que exista un único punto de respuesta de error.
 */
export class ProductController {
  constructor(
    private readonly catalogQueries: CatalogQueries,
    private readonly requestValidator: RequestValidator,
  ) {
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
  }

  registerRoutes(router: Router): void {
    router.get('/products', this.list);
    router.get('/products/:id', this.getById);
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  private async invokeValidator(
    operationNames: string[],
    input: unknown,
  ): Promise<unknown> {
    throw new Error('TODO(reto): invokeValidator');
  }

  private async invokeCatalog(
    operationNames: string[],
    argument: unknown,
  ): Promise<unknown> {
    throw new Error('TODO(reto): invokeCatalog');
  }

  private resolveListQuery(
    validation: unknown,
    rawQuery: unknown,
  ): ProductListQuery {
    throw new Error('TODO(reto): resolveListQuery');
  }

  private resolveProductId(validation: unknown, rawId: unknown): string {
    throw new Error('TODO(reto): resolveProductId');
  }

  private throwIfInvalid(validation: unknown): void {
    throw new Error('TODO(reto): throwIfInvalid');
  }

  private extractQuery(validation: unknown): ProductListQuery | undefined {
    throw new Error('TODO(reto): extractQuery');
  }

  private extractProductId(validation: unknown): string | undefined {
    throw new Error('TODO(reto): extractProductId');
  }

  private normalizeQuery(rawQuery: unknown): ProductListQuery {
    throw new Error('TODO(reto): normalizeQuery');
  }

  private toQueryIfPresent(
    record: Record<string, unknown>,
  ): ProductListQuery | undefined {
    const limit = this.toFiniteNumber(record.limit);
    const offset = this.toFiniteNumber(record.offset);

    if (limit === undefined || offset === undefined) {
      return undefined;
    }

    return { limit, offset };
  }

  private firstValue(value: unknown): unknown {
    throw new Error('TODO(reto): firstValue');
  }

  private toFiniteNumber(value: unknown): number | undefined {
    throw new Error('TODO(reto): toFiniteNumber');
  }

  private asValidationResult(value: unknown): ValidationResult | undefined {
    throw new Error('TODO(reto): asValidationResult');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

// === ARCHIVO: src/application/services/product-request-validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { isValidProductId } from '../../domain/models/product';
import {
  ValidationIssue,
  ValidationResult,
  invalidResult,
} from '../../domain/models/validation';
import { RequestValidator } from '../ports/request-validator';
import * as requestValidatorModule from '../ports/request-validator';
import * as productInputModule from '../models/product-input';
import * as productInputValidatorModule from '../ports/product-input-validator';

export interface ProductListQuery {
  limit: number;
  offset: number;
}

export const DEFAULT_PRODUCT_LIST_LIMIT = 20;
export const DEFAULT_PRODUCT_LIST_OFFSET = 0;
export const MAX_PRODUCT_LIST_LIMIT = 100;

type ValidationErrorConstructor = new (...args: any[]) => Error;

interface ValidationErrorShape extends Error {
  issues?: ValidationIssue[];
  fields?: string[];
  code?: string;
  status?: number;
  statusCode?: number;
  httpStatus?: number;
  isValidationError?: boolean;
}

/**
 * Error de respaldo para entornos donde el contrato compartido todavía no
 * expone una clase concreta. Mantiene la misma forma pública que el resto de
 * errores de aplicación.
 */
export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly status = 400;
  readonly statusCode = 400;
  readonly httpStatus = 400;
  readonly isValidationError = true;
  readonly issues: ValidationIssue[];
  readonly fields: string[];

  constructor(issues: Iterable<ValidationIssue> = []) {
    super('Request validation failed');
    this.name = 'ValidationError';
    this.issues = Array.from(issues, (issue) => ({ ...issue }));
    this.fields = Array.from(new Set(this.issues.map((issue) => issue.field)));
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function copyIssues(issues: Iterable<ValidationIssue>): ValidationIssue[] {
  return Array.from(issues, (issue) => {
    const copy: ValidationIssue = {
      field: issue.field,
      message: issue.message,
    };

    if (issue.code !== undefined) {
      copy.code = issue.code;
    }

    return copy;
  });
}

function findValidationErrorConstructors(): ValidationErrorConstructor[] {
  const constructors: ValidationErrorConstructor[] = [];
  const modules: unknown[] = [
    productInputModule,
    requestValidatorModule,
    productInputValidatorModule,
  ];

  for (const moduleValue of modules) {
    const candidate = (moduleValue as Record<string, unknown>).ValidationError;

    if (
      typeof candidate === 'function' &&
      !constructors.includes(candidate as ValidationErrorConstructor)
    ) {
      constructors.push(candidate as ValidationErrorConstructor);
    }
  }

  return constructors;
}

function assignErrorProperty(
  error: Error,
  property: string,
  value: unknown,
): void {
  try {
    (error as unknown as Record<string, unknown>)[property] = value;
  } catch {
    try {
      Object.defineProperty(error, property, {
        configurable: true,
        enumerable: true,
        writable: true,
        value,
      });
    } catch {
      // El error puede provenir de una clase con propiedades de solo lectura.
    }
  }
}

function hasSameIssues(
  error: Error,
  issues: ValidationIssue[],
): boolean {
  const candidateIssues = (error as ValidationErrorShape).issues;

  if (!Array.isArray(candidateIssues) || candidateIssues.length !== issues.length) {
    return false;
  }

  return issues.every((issue, index) => {
    const candidate = candidateIssues[index];
    return (
      candidate?.field === issue.field &&
      candidate?.message === issue.message &&
      candidate?.code === issue.code
    );
  });
}

function decorateValidationError(
  error: Error,
  issues: ValidationIssue[],
): Error {
  const normalizedIssues = copyIssues(issues);
  const fields = Array.from(
    new Set(normalizedIssues.map((issue) => issue.field)),
  );
  const shape = error as ValidationErrorShape;

  error.name = 'ValidationError';
  assignErrorProperty(error, 'issues', normalizedIssues);
  assignErrorProperty(error, 'fields', fields);
  assignErrorProperty(error, 'isValidationError', true);

  if (typeof shape.code !== 'string') {
    assignErrorProperty(error, 'code', 'VALIDATION_ERROR');
  }

  if (typeof shape.status !== 'number') {
    assignErrorProperty(error, 'status', 400);
  }

  if (typeof shape.statusCode !== 'number') {
    assignErrorProperty(error, 'statusCode', 400);
  }

  if (typeof shape.httpStatus !== 'number') {
    assignErrorProperty(error, 'httpStatus', 400);
  }

  return error;
}

/**
 * Construye la instancia de ValidationError expuesta por el contrato de la
 * aplicación. Si el proyecto la define en otro módulo, se reutiliza esa misma
 * clase para que los manejadores HTTP puedan reconocerla con instanceof.
 */
function createValidationError(issues: ValidationIssue[]): Error {
  const normalizedIssues = copyIssues(issues);
  const constructors = findValidationErrorConstructors();
  let fallbackInstance: Error | undefined;

  for (const Candidate of constructors) {
    const attempts: unknown[][] = [
      [normalizedIssues],
      [{ issues: normalizedIssues }],
      ['Request validation failed', normalizedIssues],
    ];

    for (const args of attempts) {
      try {
        const candidateError = new Candidate(...args);

        if (!(candidateError instanceof Error)) {
          continue;
        }

        const matchesContract = hasSameIssues(
          candidateError,
          normalizedIssues,
        );
        const decorated = decorateValidationError(
          candidateError,
          normalizedIssues,
        );

        fallbackInstance ??= decorated;

        if (matchesContract) {
          return decorated;
        }
      } catch {
        // Se prueba la siguiente forma de construcción admitida por el contrato.
      }
    }
  }

  if (fallbackInstance !== undefined) {
    return fallbackInstance;
  }

  return new ValidationError(normalizedIssues);
}

export class ProductRequestValidator implements RequestValidator {
  validateListQuery(query: unknown): ProductListQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  validateProductId(params: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  private asQueryRecord(query: unknown): Record<string, unknown> | null {
    throw new Error('TODO(reto): asQueryRecord');
  }

  private parseInteger(value: unknown): number | null {
    throw new Error('TODO(reto): parseInteger');
  }

  private throwIssues(issues: ValidationIssue[]): never {
    throw new Error('TODO(reto): throwIssues');
  }
}

// === ARCHIVO: src/infrastructure/persistence/in-memory-product-repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import {
  Product,
  ProductAttributes,
  cloneProduct,
} from '../../domain/models/product';

export interface ProductListQuery {
  limit: number;
  offset: number;
}

export interface ProductListResult {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
}

const DEFAULT_LIMIT = 20;
const DEFAULT_OFFSET = 0;
const MAX_LIMIT = 100;

/**
 * Adaptador de persistencia en memoria. La semilla se copia al construirlo y
 * cada lectura devuelve nuevas instancias para que los consumidores no puedan
 * alterar el estado interno por accidente.
 */
export class InMemoryProductRepository {
  private readonly products = new Map<string, Product>();

  constructor(seedProducts: readonly Product[] = []) {
    for (const product of seedProducts) {
      if (product && typeof product.id === 'string') {
        this.products.set(product.id, cloneProduct(product));
      }
    }
  }

  list(query?: ProductListQuery): any {
    throw new Error('TODO(reto): list');
  }

  findById(id: string): any {
    throw new Error('TODO(reto): findById');
  }

  findAll(): any {
    throw new Error('TODO(reto): findAll');
  }

  findByName(
    name: string,
    excludeId?: string | { excludeId?: string },
  ): any {
    throw new Error('TODO(reto): findByName');
  }

  existsByName(
    name: string,
    excludeId?: string | { excludeId?: string },
  ): any {
    throw new Error('TODO(reto): existsByName');
  }

  count(): any {
    throw new Error('TODO(reto): count');
  }

  create(...args: any[]): any {
    throw new Error('TODO(reto): create');
  }

  save(...args: any[]): any {
    throw new Error('TODO(reto): save');
  }

  insert(...args: any[]): any {
    throw new Error('TODO(reto): insert');
  }

  persist(...args: any[]): any {
    throw new Error('TODO(reto): persist');
  }

  update(...args: any[]): any {
    throw new Error('TODO(reto): update');
  }

  replace(...args: any[]): any {
    throw new Error('TODO(reto): replace');
  }

  delete(...args: any[]): any {
    throw new Error('TODO(reto): delete');
  }

  deleteById(id: string): any {
    throw new Error('TODO(reto): deleteById');
  }

  remove(...args: any[]): any {
    throw new Error('TODO(reto): remove');
  }

  removeById(id: string): any {
    throw new Error('TODO(reto): removeById');
  }

  clear(): void {
    throw new Error('TODO(reto): clear');
  }

  nextId(): string {
    throw new Error('TODO(reto): nextId');
  }

  private normalizeQuery(query?: ProductListQuery): ProductListQuery {
    throw new Error('TODO(reto): normalizeQuery');
  }

  private parseInteger(value: unknown): number | null {
    throw new Error('TODO(reto): parseInteger');
  }

  private toProduct(args: unknown[]): Product | null {
    throw new Error('TODO(reto): toProduct');
  }

  private isProduct(value: unknown): value is Product {
    throw new Error('TODO(reto): isProduct');
  }

  private isAttributes(value: unknown): value is ProductAttributes {
    throw new Error('TODO(reto): isAttributes');
  }

  private normalizeAttributes(
    attributes: ProductAttributes,
  ): ProductAttributes {
    throw new Error('TODO(reto): normalizeAttributes');
  }
}

// === ARCHIVO: src/application/services/http-error-mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CatalogUnavailableError } from '../../domain/errors/catalog-unavailable-error';
import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import { ValidationIssue } from '../../domain/models/validation';
import {
  HttpErrorResponse,
  createHttpErrorResponse,
} from '../models/http-error-response';
import type { ErrorResponder } from '../ports/error-responder';
import { ValidationError } from './product-request-validator';

/**
 * Resultado interno de la traducción: el estado HTTP y el sobre público que
 * puede serializarse sin exponer detalles de la capa de infraestructura.
 */
export interface MappedHttpError {
  statusCode: number;
  body: HttpErrorResponse;
}

export type ErrorResponderPort = ErrorResponder;

const VALIDATION_MESSAGE = 'The request contains invalid fields.';
const PRODUCT_NOT_FOUND_MESSAGE = 'The requested product was not found.';
const CATALOG_UNAVAILABLE_MESSAGE =
  'The product catalog is temporarily unavailable.';
const DUPLICATE_PRODUCT_MESSAGE =
  'A product with the same name already exists.';
const INTERNAL_ERROR_MESSAGE = 'An unexpected error occurred.';

/**
 * Traduce errores de aplicación a un contrato HTTP estable. Los mensajes
 * internos, las causas y las trazas nunca se copian a la respuesta.
 */
export class HttpErrorMapper {
  map(error: unknown, requestId: string): MappedHttpError {
    throw new Error('TODO(reto): map');
  }

  private isValidationError(error: unknown): error is ValidationError {
    throw new Error('TODO(reto): isValidationError');
  }

  private isProductNotFoundError(error: unknown): boolean {
    throw new Error('TODO(reto): isProductNotFoundError');
  }

  private isCatalogUnavailableError(error: unknown): boolean {
    throw new Error('TODO(reto): isCatalogUnavailableError');
  }

  private isDuplicateProductNameError(error: unknown): boolean {
    throw new Error('TODO(reto): isDuplicateProductNameError');
  }

  private extractPublicIssues(error: ValidationError): ValidationIssue[] {
    throw new Error('TODO(reto): extractPublicIssues');
  }

  private productNotFoundMessage(error: unknown): string {
    throw new Error('TODO(reto): productNotFoundMessage');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

// === ARCHIVO: src/infrastructure/http/middleware/http-error-handler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { ErrorResponder } from '../../../application/ports/error-responder';

interface HttpResponsePlan {
  statusCode: number;
  body: unknown;
}

/**
 * Adaptador HTTP del manejo centralizado de errores. La traducción del error
 * permanece en aplicación; este middleware solo coordina la respuesta Express.
 */
export class HttpErrorHandler {
  constructor(private readonly errorResponder: ErrorResponder) {}

  middleware(): any {
    throw new Error('TODO(reto): middleware');
  }

  handle(error: unknown, req: Request, res: Response, next: NextFunction): void {
    throw new Error('TODO(reto): handle');
  }

  private invokeResponder(error: unknown, requestId: string): unknown {
    throw new Error('TODO(reto): invokeResponder');
  }

  private toHttpResponsePlan(mappedError: unknown): HttpResponsePlan {
    throw new Error('TODO(reto): toHttpResponsePlan');
  }

  private resolveRequestId(req: Request, res: Response): string {
    throw new Error('TODO(reto): resolveRequestId');
  }

  private asNonEmptyString(value: unknown): string | undefined {
    throw new Error('TODO(reto): asNonEmptyString');
  }

  private firstFiniteNumber(...values: unknown[]): number | undefined {
    throw new Error('TODO(reto): firstFiniteNumber');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import {
  ProductCatalog,
  ProductListQuery,
  ProductListResult,
} from '../application/services/product-catalog';
import { ProductRepository } from '../application/ports/product-repository';
import { CatalogUnavailableError } from '../domain/errors/catalog-unavailable-error';
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { Product } from '../domain/models/product';

describe('ProductCatalog', () => {
  const query: ProductListQuery = { limit: 20, offset: 0 };

  const keyboard: Product = {
    id: 'prod-1',
    name: 'Mechanical keyboard',
    price: 120,
    stock: 8,
  };

  const mouse: Product = {
    id: 'prod-2',
    name: 'Wireless mouse',
    price: 45,
    stock: 15,
  };

  function repositoryWith(
    list: jest.Mock,
    findById: jest.Mock,
  ): ProductRepository {
    return { list, findById } as unknown as ProductRepository;
  }

  it('Lista los productos disponibles', async () => {
    const repositoryResult: ProductListResult = {
      items: [keyboard, mouse],
      total: 2,
      limit: 20,
      offset: 0,
    };
    const list = jest.fn().mockResolvedValue(repositoryResult);
    const catalog = new ProductCatalog(repositoryWith(list, jest.fn()));

    await expect(catalog.listProducts(query)).resolves.toEqual(repositoryResult);
    expect(list).toHaveBeenCalledTimes(1);
    expect(list).toHaveBeenCalledWith(query);
  });

  it('Devuelve un catálogo vacío sin error', async () => {
    const emptyResult: ProductListResult = {
      items: [],
      total: 0,
      limit: 20,
      offset: 0,
    };
    const catalog = new ProductCatalog(
      repositoryWith(jest.fn().mockResolvedValue(emptyResult), jest.fn()),
    );

    await expect(catalog.listProducts(query)).resolves.toEqual({
      items: [],
      total: 0,
      limit: 20,
      offset: 0,
    });
  });

  it('Obtiene un producto existente', async () => {
    const findById = jest.fn().mockResolvedValue(keyboard);
    const catalog = new ProductCatalog(repositoryWith(jest.fn(), findById));

    await expect(catalog.getProductById('prod-1')).resolves.toBe(keyboard);
    expect(findById).toHaveBeenCalledWith('prod-1');
  });

  it('Rechaza la consulta de un producto inexistente', async () => {
    const catalog = new ProductCatalog(
      repositoryWith(jest.fn(), jest.fn().mockResolvedValue(null)),
    );

    const error = await catalog
      .getProductById('missing-product')
      .then(
        () => undefined,
        (reason: unknown) => reason,
      );

    expect(error).toBeInstanceOf(ProductNotFoundError);
    expect((error as ProductNotFoundError).productId).toBe('missing-product');
  });

  it('Aísla un fallo del repositorio', async () => {
    const sensitiveMessage =
      'connection failed for user=admin password=super-secret';
    const catalog = new ProductCatalog(
      repositoryWith(
        jest.fn().mockRejectedValue(new Error(sensitiveMessage)),
        jest.fn(),
      ),
    );

    const error = await catalog.listProducts(query).then(
      () => undefined,
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(CatalogUnavailableError);
    expect((error as Error).message).not.toContain('super-secret');
    expect(JSON.stringify(error)).not.toContain('super-secret');
    expect((error as { cause?: unknown }).cause).toBeUndefined();
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { Product } from '../domain/models/product';
import { ProductController } from '../infrastructure/http/controllers/product-controller';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory-product-repository';
import {
  ProductRequestValidator,
  ValidationError,
} from '../application/services/product-request-validator';

function createResponse() {
  const response: any = {};
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

function product(id: string, name: string): Product {
  return {
    id,
    name,
    price: 25,
    stock: 4,
  };
}

describe('p2 - adaptación de endpoints Express', () => {
  it('Lista el catálogo por HTTP', async () => {
    const result = {
      items: [product('prod-1', 'Teclado')],
      total: 1,
      limit: 10,
      offset: 20,
    };
    const catalogQueries = {
      listProducts: jest.fn().mockResolvedValue(result),
    };
    const requestValidator = {
      validateListQuery: jest
        .fn()
        .mockReturnValue({ limit: 10, offset: 20 }),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const req = { query: { limit: '10', offset: '20' } };
    const res = createResponse();
    const next = jest.fn();

    await controller.list(req as any, res, next);

    expect(requestValidator.validateListQuery).toHaveBeenCalledWith(req.query);
    expect(catalogQueries.listProducts).toHaveBeenCalledWith({
      limit: 10,
      offset: 20,
    });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(result);
    expect(next).not.toHaveBeenCalled();
  });

  it('Obtiene un producto por HTTP', async () => {
    const expectedProduct = product('prod-1', 'Teclado');
    const catalogQueries = {
      getProductById: jest.fn().mockResolvedValue(expectedProduct),
    };
    const requestValidator = {
      validateProductId: jest.fn().mockReturnValue('prod-1'),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const req = { params: { id: 'prod-1' } };
    const res = createResponse();
    const next = jest.fn();

    await controller.getById(req as any, res, next);

    expect(requestValidator.validateProductId).toHaveBeenCalledWith(req.params);
    expect(catalogQueries.getProductById).toHaveBeenCalledWith('prod-1');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expectedProduct);
    expect(next).not.toHaveBeenCalled();
  });

  it('Detiene una consulta HTTP inválida', async () => {
    const validationError = new ValidationError([
      {
        field: 'limit',
        code: 'OUT_OF_RANGE',
        message: 'The limit must be between 1 and 100',
      },
    ]);
    const catalogQueries = {
      listProducts: jest.fn(),
    };
    const requestValidator = {
      validateListQuery: jest.fn().mockImplementation(() => {
        throw validationError;
      }),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const res = createResponse();
    const next = jest.fn();

    await controller.list({ query: { limit: '0' } } as any, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(validationError);
    expect(catalogQueries.listProducts).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it('Deriva un producto inexistente al manejo central', async () => {
    const notFoundError = new ProductNotFoundError('prod-9');
    const catalogQueries = {
      getProductById: jest.fn().mockRejectedValue(notFoundError),
    };
    const requestValidator = {
      validateProductId: jest.fn().mockReturnValue('prod-9'),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const res = createResponse();
    const next = jest.fn();

    await controller.getById(
      { params: { id: 'prod-9' } } as any,
      res,
      next,
    );

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(notFoundError);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it('Registra las rutas del catálogo', () => {
    const controller = new ProductController(
      { listProducts: jest.fn(), getProductById: jest.fn() } as any,
      {
        validateListQuery: jest.fn(),
        validateProductId: jest.fn(),
      } as any,
    );
    const router = { get: jest.fn() };

    controller.registerRoutes(router as any);

    expect(router.get).toHaveBeenCalledWith(
      '/products',
      expect.any(Function),
    );
    expect(router.get).toHaveBeenCalledWith(
      '/products/:id',
      expect.any(Function),
    );
  });
});

describe('p3 - validación y normalización de entradas', () => {
  const validator = new ProductRequestValidator();

  it('Normaliza una paginación válida', () => {
    expect(validator.validateListQuery({ limit: '10', offset: '20' })).toEqual({
      limit: 10,
      offset: 20,
    });
  });

  it('Aplica la paginación predeterminada', () => {
    expect(validator.validateListQuery({})).toEqual({ limit: 20, offset: 0 });
  });

  it('Rechaza una consulta con paginación inválida', () => {
    for (const query of [{ limit: '0' }, { offset: '-1' }]) {
      let capturedError: unknown;

      try {
        validator.validateListQuery(query);
      } catch (error) {
        capturedError = error;
      }

      expect(capturedError).toBeInstanceOf(ValidationError);
      const validationError = capturedError as ValidationError;
      const expectedField = 'limit' in query ? 'limit' : 'offset';
      expect(
        validationError.issues.some((issue) => issue.field === expectedField),
      ).toBe(true);
    }
  });

  it('Rechaza un identificador malformado', () => {
    const invalidParams = [
      { id: '' },
      { id: 'a'.repeat(65) },
      { id: 'producto con espacios' },
    ];

    for (const params of invalidParams) {
      let capturedError: unknown;

      try {
        validator.validateProductId(params);
      } catch (error) {
        capturedError = error;
      }

      expect(capturedError).toBeInstanceOf(ValidationError);
      expect(
        (capturedError as ValidationError).issues.some(
          (issue) => issue.field === 'id',
        ),
      ).toBe(true);
    }
  });
});

describe('p4 - adaptador de persistencia en memoria', () => {
  const seed = [
    product('prod-1', 'Teclado'),
    product('prod-2', 'Mouse'),
    product('prod-3', 'Monitor'),
  ];

  it('Lista productos desde el adaptador', () => {
    const repository = new InMemoryProductRepository(seed);

    const result = repository.list({ limit: 2, offset: 1 });

    expect(result.items.map((item: Product) => item.id)).toEqual([
      'prod-2',
      'prod-3',
    ]);
    expect(result.total).toBe(3);
    expect(result.limit).toBe(2);
    expect(result.offset).toBe(1);
  });

  it('Encuentra un producto por identificador', () => {
    const repository = new InMemoryProductRepository(seed);

    expect(repository.findById('prod-1')).toEqual(seed[0]);
  });

  it('Devuelve null cuando el producto no existe', () => {
    const repository = new InMemoryProductRepository(seed);

    expect(repository.findById('prod-inexistente')).toBeNull();
  });
});

// === ARCHIVO: src/application/models/product-input.ts ===
import {
  ProductAttributes,
  normalizeProductName,
  validateProductAttributes,
} from '../../domain/models/product';
import {
  ValidationResult,
  invalidResult,
} from '../../domain/models/validation';
import { ProductListQuery } from '../services/product-catalog';

export type { ProductListQuery };

/**
 * Entrada admitida al crear un producto. El identificador lo administra la
 * capa de aplicación o el repositorio, nunca el cliente.
 */
export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
}

/**
 * Entrada admitida al reemplazar un producto. PUT exige el recurso completo.
 */
export interface UpdateProductInput {
  name: string;
  price: number;
  stock: number;
}

export type ProductInput = CreateProductInput | UpdateProductInput;

export type ProductInputField = 'name' | 'price' | 'stock';

export const PRODUCT_INPUT_FIELDS: readonly ProductInputField[] = [
  'name',
  'price',
  'stock',
];

/**
 * Forma cruda del cuerpo antes de validar. Se modela con unknown para que los
 * adaptadores HTTP entreguen req.body sin conversiones prematuras.
 */
export interface ProductInputBody {
  name?: unknown;
  price?: unknown;
  stock?: unknown;
  [key: string]: unknown;
}

export function isProductInputRecord(
  value: unknown,
): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Convierte una entrada tipada en atributos de dominio, normalizando el nombre
 * para que la unicidad no dependa de espacios laterales.
 */
export function toProductAttributes(input: ProductInput): ProductAttributes {
  return {
    name: normalizeProductName(input.name),
    price: input.price,
    stock: input.stock,
  };
}

export function normalizeCreateProductInput(
  input: CreateProductInput,
): CreateProductInput {
  return {
    name: normalizeProductName(input.name),
    price: input.price,
    stock: input.stock,
  };
}

export function normalizeUpdateProductInput(
  input: UpdateProductInput,
): UpdateProductInput {
  return {
    name: normalizeProductName(input.name),
    price: input.price,
    stock: input.stock,
  };
}

function validateInputRecord(value: unknown): ValidationResult {
  if (!isProductInputRecord(value)) {
    return invalidResult([
      {
        field: 'body',
        code: 'INVALID_TYPE',
        message: 'Product input must be an object',
      },
    ]);
  }

  return validateProductAttributes({
    name: value.name as string,
    price: value.price as number,
    stock: value.stock as number,
  });
}

/**
 * Valida el cuerpo de creación con las reglas de atributos del dominio. No
 * consulta persistencia ni conoce el transporte HTTP.
 */
export function validateCreateProductInput(
  value: unknown,
): ValidationResult {
  return validateInputRecord(value);
}

/**
 * Valida el cuerpo de reemplazo con las mismas reglas que la creación para
 * que PUT no acepte estados que POST rechazaría.
 */
export function validateUpdateProductInput(
  value: unknown,
): ValidationResult {
  return validateInputRecord(value);
}

export function isCreateProductInput(
  value: unknown,
): value is CreateProductInput {
  return validateCreateProductInput(value).valid;
}

export function isUpdateProductInput(
  value: unknown,
): value is UpdateProductInput {
  return validateUpdateProductInput(value).valid;
}

/**
 * Detecta propiedades ajenas al contrato sin rechazar el cuerpo; la decisión
 * de ignorarlas o reportarlas pertenece al validador de aplicación.
 */
export function findUnknownProductInputFields(
  value: ProductInputBody,
): string[] {
  return Object.keys(value).filter(
    (key) => !(PRODUCT_INPUT_FIELDS as readonly string[]).includes(key),
  );
}

/**
 * Alias de compatibilidad: los controladores HTTP importan estos nombres desde
 * este módulo. Reexportan la misma lógica sin duplicarla.
 */
export type con = CreateProductInput;
export type cuerpo = ProductInputBody;
export type sin = ProductInputBody;

// === ARCHIVO: src/application/ports/product-repository.ts ===
import { Product } from '../../domain/models/product';
import {
  CreateProductInput,
  UpdateProductInput,
} from '../models/product-input';
import { ProductListQuery, ProductListResult } from './catalog-queries';

/**
 * Los adaptadores pueden ser síncronos o asíncronos. El puerto admite ambas
 * formas para que la capa de aplicación no quede atada a una tecnología de
 * persistencia concreta.
 */
export type ProductRepositoryResult<T> = T | Promise<T>;

/**
 * Puerto de persistencia del catálogo. La aplicación depende de este contrato
 * y nunca de una colección, un ORM o un cliente concreto.
 */
export interface ProductRepository {
  list(query: ProductListQuery): ProductRepositoryResult<ProductListResult>;

  findById(id: string): ProductRepositoryResult<Product | null>;

  findAll?(): ProductRepositoryResult<Product[]>;

  findByName?(
    name: string,
    excludeId?: string,
  ): ProductRepositoryResult<Product | null>;

  existsByName?(
    name: string,
    excludeId?: string,
  ): ProductRepositoryResult<boolean>;

  count?(): ProductRepositoryResult<number>;

  create?(
    input: CreateProductInput,
    id?: string,
  ): ProductRepositoryResult<Product>;

  update?(
    id: string,
    input: UpdateProductInput,
  ): ProductRepositoryResult<Product | null>;

  delete?(id: string): ProductRepositoryResult<boolean>;
}

// === ARCHIVO: src/application/ports/catalog-queries.ts ===
import { Product } from '../../domain/models/product';

/**
 * Ventana de paginación ya normalizada. limit y offset siempre llegan con
 * valores válidos a los casos de uso.
 */
export interface ProductListQuery {
  limit: number;
  offset: number;
}

/**
 * Página de catálogo: total representa la cantidad completa antes de aplicar
 * la ventana, no solamente los elementos incluidos en items.
 */
export interface ProductListResult {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
}

/**
 * Filtros opcionales que un adaptador de lectura puede soportar sin cambiar el
 * contrato básico de paginación.
 */
export interface CatalogQueryFilters {
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  onlyInStock?: boolean;
}

export type CatalogQuery = ProductListQuery & CatalogQueryFilters;

export type ProductListParams = ProductListQuery;

export type ProductPage = ProductListResult;

/**
 * Puerto de lectura del catálogo consumido por los adaptadores de entrada.
 * Mantiene a HTTP fuera de la aplicación y permite sustituir el caso de uso
 * por cualquier implementación que respete estas operaciones.
 */
export interface CatalogQueries {
  listProducts(query: ProductListQuery): Promise<ProductListResult>;

  getProductById(id: string): Promise<Product>;

  list?(
    query: ProductListQuery,
  ): ProductListResult | Promise<ProductListResult>;

  findById?(id: string): Product | null | Promise<Product | null>;
}

// === ARCHIVO: src/application/ports/request-validator.ts ===
/**
 * Forma mínima de una consulta de colección ya validada. Los adaptadores HTTP
 * entregan valores crudos y el validador devuelve siempre enteros normalizados.
 */
export interface RequestListQuery {
  limit: number;
  offset: number;
}

/**
 * Puerto de entrada para validar peticiones HTTP sin acoplar la aplicación a
 * Express. Los métodos reciben unknown porque los query params y los parámetros
 * de ruta llegan como texto; la implementación decide cómo interpretarlos y
 * lanza un error de validación cuando no cumplen el contrato.
 */
export interface RequestValidator<
  TListQuery extends RequestListQuery = RequestListQuery,
  TIdentifier = string,
> {
  validateListQuery(query: unknown): TListQuery;

  validateProductId(params: unknown): TIdentifier;
}

/**
 * Nombres de las operaciones del puerto, útiles para adaptadores que resuelven
 * la validación de forma dinámica sin duplicar literales.
 */
export const REQUEST_VALIDATOR_OPERATIONS = {
  listQuery: 'validateListQuery',
  productId: 'validateProductId',
} as const;

// === ARCHIVO: src/application/ports/product-input-validator.ts ===
import { ValidationResult } from '../../domain/models/validation';
import { ProductInput } from '../models/product-input';

/**
 * Resultado de validar una entrada cuando se necesita conservar tanto el valor
 * normalizado como el detalle de las incidencias detectadas.
 */
export interface ProductInputValidation {
  input: ProductInput;
  result: ValidationResult;
}

/**
 * Puerto de entrada para validar y normalizar el cuerpo de las operaciones de
 * escritura. La implementación debe rechazar tipos incorrectos, normalizar el
 * nombre y garantizar las reglas de precio y stock antes de devolver el valor.
 */
export interface ProductInputValidator {
  validateCreateInput(payload: unknown): ProductInput;

  validateUpdateInput(payload: unknown): ProductInput;
}

/**
 * Nombres de las operaciones de validación, expuestos para que los servicios de
 * aplicación puedan resolverlas sin acoplarse a una implementación concreta.
 */
export const PRODUCT_INPUT_VALIDATOR_OPERATIONS = {
  create: 'validateCreateInput',
  update: 'validateUpdateInput',
} as const;

/**
 * Permite a los consumidores distinguir una validación exitosa sin repetir la
 * comprobación del arreglo de incidencias.
 */
export function isValidProductInput(
  validation: ProductInputValidation,
): boolean {
  return validation.result.valid && validation.result.issues.length === 0;
}

// === ARCHIVO: src/application/ports/product-writer.ts ===
import { Product } from '../../domain/models/product';
import { ProductInput } from '../models/product-input';

/**
 * Identificador público de un producto. Se deriva del modelo para que los
 * adaptadores no dupliquen la definición del tipo.
 */
export type ProductId = Product['id'];

/**
 * Comando de reemplazo que agrupa el identificador de la ruta con los atributos
 * validados del cuerpo. Resulta útil para adaptadores que construyen la
 * operación antes de invocar el caso de uso.
 */
export interface ReplaceProductCommand {
  productId: ProductId;
  input: ProductInput;
}

/**
 * Puerto de entrada de los casos de uso de escritura del catálogo. Los
 * controladores HTTP dependen de esta abstracción y nunca del repositorio; las
 * reglas de unicidad, existencia y validación se resuelven en la implementación.
 */
export interface ProductWriter {
  createProduct(input: ProductInput): Promise<Product>;

  replaceProduct(
    productId: ProductId,
    input: ProductInput,
  ): Promise<Product>;

  deleteProduct(productId: ProductId): Promise<unknown>;
}

/**
 * Nombres de las operaciones de escritura, expuestos para que la capa HTTP
 * pueda invocar el puerto sin conocer la clase que lo implementa.
 */
export const PRODUCT_WRITER_OPERATIONS = {
  create: 'createProduct',
  replace: 'replaceProduct',
  delete: 'deleteProduct',
} as const;

// === ARCHIVO: src/application/services/product-payload-validator.ts ===
import { ProductInput } from '../models/product-input';
import { ProductInputValidator } from '../ports/product-input-validator';
import {
  ValidationIssue,
  ValidationResult,
  invalidResult,
  validResult,
} from '../../domain/models/validation';
import { ValidationError } from './product-request-validator';

type PayloadRecord = Record<string, unknown>;

/**
 * Valida y normaliza los cuerpos de creación y reemplazo de productos.
 * Es independiente de HTTP: recibe valores desconocidos y devuelve
 * resultados de validación o atributos listos para el dominio.
 */
export class ProductPayloadValidator implements ProductInputValidator {
  /** Valida una creación; lanza ValidationError si el cuerpo es inválido. */
  validateCreateInput(payload: unknown): ProductInput {
    const validation = this.validateCreate(payload);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return this.normalizeCreate(payload);
  }

  /** Valida un reemplazo; lanza ValidationError si el cuerpo es inválido. */
  validateUpdateInput(payload: unknown): ProductInput {
    const validation = this.validateUpdate(payload);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return this.normalizeUpdate(payload);
  }

  validateCreate(payload: unknown): ValidationResult {
    const issues = this.collectFullPayloadIssues(payload);
    return issues.length === 0 ? validResult() : invalidResult(issues);
  }

  validateUpdate(payload: unknown): ValidationResult {
    return this.validateCreate(payload);
  }

  validatePatch(payload: unknown): ValidationResult {
    const record = this.asRecord(payload);

    if (record === null) {
      return invalidResult([this.invalidBodyIssue()]);
    }

    const issues: ValidationIssue[] = [];
    const hasName = this.hasValue(record, 'name');
    const hasPrice = this.hasValue(record, 'price');
    const hasStock = this.hasValue(record, 'stock');

    if (!hasName && !hasPrice && !hasStock) {
      issues.push({
        field: 'body',
        code: 'EMPTY_PATCH',
        message: 'At least one product attribute must be provided',
      });
    }

    if (hasName) {
      this.collectNameIssues(record.name, issues, true);
    }

    if (hasPrice) {
      this.collectPriceIssues(record.price, issues, true);
    }

    if (hasStock) {
      this.collectStockIssues(record.stock, issues, true);
    }

    return issues.length === 0 ? validResult() : invalidResult(issues);
  }

  /** Alias de compatibilidad para consumidores que validan un alta genérica. */
  validate(payload: unknown): ValidationResult {
    return this.validateCreate(payload);
  }

  validateProductInput(payload: unknown): ValidationResult {
    return this.validateCreate(payload);
  }

  /**
   * Devuelve los atributos normalizados de una creación. Debe usarse tras
   * una validación exitosa; ante un cuerpo inválido conserva valores neutros.
   */
  normalizeCreate(payload: unknown): ProductInput {
    const record = this.asRecord(payload) ?? {};

    return {
      name: this.normalizeName(record.name),
      price: this.normalizeFiniteNumber(record.price),
      stock: this.normalizeInteger(record.stock),
    };
  }

  normalizeUpdate(payload: unknown): ProductInput {
    return this.normalizeCreate(payload);
  }

  /** Normaliza solo los atributos presentes, preservando la semántica parcial. */
  normalizePatch(payload: unknown): Partial<ProductInput> {
    const record = this.asRecord(payload) ?? {};
    const patch: Partial<ProductInput> = {};

    if (typeof record.name === 'string') {
      patch.name = record.name.trim();
    }

    if (typeof record.price === 'number' && Number.isFinite(record.price)) {
      patch.price = record.price;
    }

    if (typeof record.stock === 'number' && Number.isFinite(record.stock)) {
      patch.stock = record.stock;
    }

    return patch;
  }

  toProductInput(payload: unknown): ProductInput {
    return this.normalizeCreate(payload);
  }

  toProductPatchInput(payload: unknown): Partial<ProductInput> {
    return this.normalizePatch(payload);
  }

  isValidCreate(payload: unknown): boolean {
    return this.validateCreate(payload).valid;
  }

  isValidUpdate(payload: unknown): boolean {
    return this.validateUpdate(payload).valid;
  }

  private collectFullPayloadIssues(payload: unknown): ValidationIssue[] {
    const record = this.asRecord(payload);

    if (record === null) {
      return [this.invalidBodyIssue()];
    }

    const issues: ValidationIssue[] = [];
    this.collectNameIssues(record.name, issues, true);
    this.collectPriceIssues(record.price, issues, true);
    this.collectStockIssues(record.stock, issues, true);
    return issues;
  }

  private collectNameIssues(
    value: unknown,
    issues: ValidationIssue[],
    required: boolean,
  ): void {
    if (value === undefined) {
      if (required) {
        issues.push({
          field: 'name',
          code: 'REQUIRED',
          message: 'Product name is required',
        });
      }
      return;
    }

    if (typeof value !== 'string') {
      issues.push({
        field: 'name',
        code: 'INVALID_TYPE',
        message: 'Product name must be a string',
      });
      return;
    }

    if (value.trim().length === 0) {
      issues.push({
        field: 'name',
        code: 'REQUIRED',
        message: 'Product name cannot be empty',
      });
    }
  }

  private collectPriceIssues(
    value: unknown,
    issues: ValidationIssue[],
    required: boolean,
  ): void {
    if (value === undefined) {
      if (required) {
        issues.push({
          field: 'price',
          code: 'REQUIRED',
          message: 'Product price is required',
        });
      }
      return;
    }

    if (typeof value !== 'number' || !Number.isFinite(value)) {
      issues.push({
        field: 'price',
        code: 'INVALID_TYPE',
        message: 'Product price must be a finite number',
      });
      return;
    }

    if (value < 0) {
      issues.push({
        field: 'price',
        code: 'OUT_OF_RANGE',
        message: 'Product price cannot be negative',
      });
    }
  }

  private collectStockIssues(
    value: unknown,
    issues: ValidationIssue[],
    required: boolean,
  ): void {
    if (value === undefined) {
      if (required) {
        issues.push({
          field: 'stock',
          code: 'REQUIRED',
          message: 'Product stock is required',
        });
      }
      return;
    }

    if (typeof value !== 'number' || !Number.isFinite(value)) {
      issues.push({
        field: 'stock',
        code: 'INVALID_TYPE',
        message: 'Product stock must be a finite number',
      });
      return;
    }

    if (!Number.isInteger(value)) {
      issues.push({
        field: 'stock',
        code: 'INVALID_FORMAT',
        message: 'Product stock must be an integer',
      });
      return;
    }

    if (value < 0) {
      issues.push({
        field: 'stock',
        code: 'OUT_OF_RANGE',
        message: 'Product stock cannot be negative',
      });
    }
  }

  private invalidBodyIssue(): ValidationIssue {
    return {
      field: 'body',
      code: 'INVALID_TYPE',
      message: 'Request body must be a JSON object',
    };
  }

  private hasValue(record: PayloadRecord, field: string): boolean {
    return (
      Object.prototype.hasOwnProperty.call(record, field) &&
      record[field] !== undefined
    );
  }

  private asRecord(payload: unknown): PayloadRecord | null {
    if (
      payload === null ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      return null;
    }

    return payload as PayloadRecord;
  }

  private normalizeName(value: unknown): string {
    return typeof value === 'string' ? value.trim() : '';
  }

  private normalizeFiniteNumber(value: unknown): number {
    return typeof value === 'number' && Number.isFinite(value) ? value : 0;
  }

  private normalizeInteger(value: unknown): number {
    return typeof value === 'number' &&
      Number.isFinite(value) &&
      Number.isInteger(value)
      ? value
      : 0;
  }
}

export default ProductPayloadValidator;

// === ARCHIVO: src/application/services/product-write-service.ts ===
import { randomUUID } from 'crypto';

import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import {
  cloneProduct,
  isValidProductId,
  normalizeProductName,
  validateProduct,
  validateProductAttributes,
} from '../../domain/models/product';
import type {
  Product,
  ProductAttributes,
} from '../../domain/models/product';
import type { ValidationIssue } from '../../domain/models/validation';
import type { ProductInput } from '../models/product-input';
import type { ProductRepository } from '../ports/product-repository';
import type { ProductWriter } from '../ports/product-writer';
import { ValidationError } from './product-request-validator';

type PortOperation = (...args: any[]) => any;
type UnknownRecord = Record<string, unknown>;

interface ProductCollection {
  supported: boolean;
  products: Product[];
}

const COLLECTION_PAGE_SIZE = 100;
const MAX_COLLECTION_PAGES = 1000;

/**
 * Casos de uso de escritura del catálogo.
 *
 * El servicio no conoce Express ni una implementación concreta de persistencia:
 * normaliza la entrada, aplica las reglas de unicidad y delega la escritura en
 * el puerto disponible. Las operaciones pueden ser síncronas o asíncronas.
 */
export class ProductWriteService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly productWriter?: unknown,
  ) {}

  async createProduct(input: ProductInput): Promise<Product> {
    const attributes = this.validateAndNormalizeInput(input);

    await this.ensureUniqueName(attributes.name);

    const product = await this.buildNewProduct(attributes);
    const persistedResult = await this.persistNewProduct(product);

    return this.resolvePersistedProduct(persistedResult, product);
  }

  async replaceProduct(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    const target = this.resolveIdentityAndInput(idOrProduct, input);
    const id = this.requireValidProductId(target.id);
    const attributes = this.validateAndNormalizeInput(target.input);
    const existingProduct = await this.findProductById(id);

    if (existingProduct === null) {
      throw new ProductNotFoundError(id);
    }

    await this.ensureUniqueName(attributes.name, id);

    const replacement: Product = {
      id,
      name: attributes.name,
      price: attributes.price,
      stock: attributes.stock,
    };

    const validation = validateProduct(replacement);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    const persistedResult = await this.persistExistingProduct(replacement);

    return this.resolvePersistedProduct(persistedResult, replacement);
  }

  async deleteProduct(idOrProduct: string | Product): Promise<any> {
    const id = this.requireValidProductId(this.extractProductId(idOrProduct));
    const existingProduct = await this.findProductById(id);

    if (existingProduct === null) {
      throw new ProductNotFoundError(id);
    }

    const deletionResult = await this.removePersistedProduct(
      id,
      existingProduct,
    );

    if (this.indicatesMissingProduct(deletionResult)) {
      throw new ProductNotFoundError(id);
    }

    return true;
  }

  async create(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async add(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async insert(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async addProduct(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async update(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async replace(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async updateProduct(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async modifyProduct(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async save(product: Product): Promise<Product> {
    const record = this.asRecord(product);
    const candidateId = record?.id;

    if (isValidProductId(candidateId)) {
      const existingProduct = await this.findProductById(candidateId);

      if (existingProduct !== null) {
        return this.replaceProduct(candidateId, product);
      }
    }

    return this.createProduct(product);
  }

  async saveProduct(
    productOrId: Product | ProductInput | string,
    input?: ProductInput,
  ): Promise<Product> {
    if (typeof productOrId === 'string') {
      return this.replaceProduct(productOrId, input as ProductInput);
    }

    const record = this.asRecord(productOrId);

    if (record !== undefined && isValidProductId(record.id)) {
      return this.save(productOrId as Product);
    }

    return this.createProduct(productOrId as ProductInput);
  }

  async write(product: Product): Promise<Product> {
    return this.save(product);
  }

  async persist(product: Product): Promise<Product> {
    return this.save(product);
  }

  async delete(idOrProduct: string | Product): Promise<any> {
    return this.deleteProduct(idOrProduct);
  }

  async remove(idOrProduct: string | Product): Promise<any> {
    return this.deleteProduct(idOrProduct);
  }

  async removeProduct(idOrProduct: string | Product): Promise<any> {
    return this.deleteProduct(idOrProduct);
  }

  async deleteById(id: string): Promise<any> {
    return this.deleteProduct(id);
  }

  async removeById(id: string): Promise<any> {
    return this.deleteProduct(id);
  }

  private validateAndNormalizeInput(input: ProductInput): ProductAttributes {
    const inputRecord = this.asRecord(input);
    const rawName = inputRecord?.name;
    const normalizedName =
      typeof rawName === 'string' ? normalizeProductName(rawName) : rawName;

    const candidate = {
      name: normalizedName,
      price: inputRecord?.price,
      stock: inputRecord?.stock,
    } as unknown as ProductAttributes;

    const validation = validateProductAttributes(candidate);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return {
      name: normalizeProductName(candidate.name),
      price: candidate.price,
      stock: candidate.stock,
    };
  }

  private requireValidProductId(id: unknown): string {
    if (!isValidProductId(id)) {
      const issues: ValidationIssue[] = [
        {
          field: 'id',
          code: 'INVALID_FORMAT',
          message:
            'Product id must contain between 1 and 64 letters, digits, underscores or hyphens',
        },
      ];

      throw new ValidationError(issues);
    }

    return id;
  }

  private resolveIdentityAndInput(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): { id: unknown; input: ProductInput } {
    if (typeof idOrProduct === 'string') {
      return {
        id: idOrProduct,
        input: input as ProductInput,
      };
    }

    const productRecord = this.asRecord(idOrProduct);

    return {
      id: productRecord?.id,
      input: (input ?? idOrProduct) as ProductInput,
    };
  }

  private extractProductId(idOrProduct: string | Product): unknown {
    if (typeof idOrProduct === 'string') {
      return idOrProduct;
    }

    return this.asRecord(idOrProduct)?.id;
  }

  private async buildNewProduct(
    attributes: ProductAttributes,
  ): Promise<Product> {
    const id = await this.nextUniqueProductId();
    const product: Product = {
      id,
      name: attributes.name,
      price: attributes.price,
      stock: attributes.stock,
    };

    const validation = validateProduct(product);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return cloneProduct(product);
  }

  private async ensureUniqueName(
    name: string,
    excludeId?: string,
  ): Promise<void> {
    const canonicalName = this.canonicalizeName(name);
    const collection = await this.loadProductCollection();

    if (collection.supported) {
      const duplicate = collection.products.find(
        (product) =>
          product.id !== excludeId &&
          this.canonicalizeName(product.name) === canonicalName,
      );

      if (duplicate !== undefined) {
        throw new DuplicateProductNameError(name);
      }

      return;
    }

    const findByNameOperation = this.findOperation(this.productRepository, [
      'findByName',
      'getByName',
      'findOneByName',
    ]);

    if (findByNameOperation !== undefined) {
      const foundProducts = this.extractProducts(
        await findByNameOperation(name),
      );
      const duplicate = foundProducts.find(
        (product) =>
          product.id !== excludeId &&
          this.canonicalizeName(product.name) === canonicalName,
      );

      if (duplicate !== undefined) {
        throw new DuplicateProductNameError(name);
      }
    }

    const existsOperation = this.findOperation(this.productRepository, [
      'existsByName',
      'existsName',
      'hasName',
    ]);

    if (existsOperation === undefined) {
      return;
    }

    const existenceResult = await existsOperation(name, excludeId);

    if (
      await this.indicatesExistingName(
        existenceResult,
        name,
        excludeId,
        canonicalName,
      )
    ) {
      throw new DuplicateProductNameError(name);
    }
  }

  private async indicatesExistingName(
    result: unknown,
    name: string,
    excludeId: string | undefined,
    canonicalName: string,
  ): Promise<boolean> {
    if (result === true) {
      if (excludeId !== undefined) {
        const findByNameOperation = this.findOperation(
          this.productRepository,
          ['findByName', 'getByName', 'findOneByName'],
        );

        if (findByNameOperation !== undefined) {
          const foundProduct = this.extractProduct(
            await findByNameOperation(name, excludeId),
          );

          if (foundProduct !== null) {
            return foundProduct.id !== excludeId;
          }

          return false;
        }
      }

      return true;
    }

    if (result === false || result === null || result === undefined) {
      return false;
    }

    const product = this.extractProduct(result);

    if (product !== null) {
      return (
        product.id !== excludeId &&
        this.canonicalizeName(product.name) === canonicalName
      );
    }

    const record = this.asRecord(result);

    if (record === undefined) {
      return false;
    }

    for (const key of ['exists', 'found', 'duplicate']) {
      if (typeof record[key] === 'boolean') {
        return record[key] as boolean;
      }
    }

    return false;
  }

  private canonicalizeName(name: string): string {
    return normalizeProductName(name).toLowerCase();
  }

  private async findProductById(id: string): Promise<Product | null> {
    const findOperation = this.findOperation(this.productRepository, [
      'findById',
      'getById',
      'findOne',
      'find',
      'get',
    ]);

    if (findOperation !== undefined) {
      try {
        const result = await findOperation(id);
        const product = this.extractProduct(result);

        if (product !== null && product.id === id) {
          return product;
        }

        if (result === null || result === undefined || result === false) {
          return null;
        }
      } catch (error) {
        if (error instanceof ProductNotFoundError) {
          return null;
        }

        throw error;
      }
    }

    const collection = await this.loadProductCollection();

    return (
      collection.products.find((product) => product.id === id) ?? null
    );
  }

  private async loadProductCollection(): Promise<ProductCollection> {
    const findAllOperation = this.findOperation(this.productRepository, [
      'findAll',
      'getAll',
      'all',
    ]);

    if (findAllOperation !== undefined) {
      const result = await findAllOperation();

      return {
        supported: true,
        products: this.deduplicateProducts(this.extractProducts(result)),
      };
    }

    const listOperation = this.findOperation(this.productRepository, [
      'list',
      'listProducts',
      'paginate',
    ]);

    if (listOperation === undefined) {
      return {
        supported: false,
        products: [],
      };
    }

    const collectedProducts: Product[] = [];
    const seenIds = new Set<string>();
    let offset = 0;
    let total: number | undefined;

    for (let page = 0; page < MAX_COLLECTION_PAGES; page += 1) {
      const result =
        listOperation.length >= 2
          ? await listOperation(COLLECTION_PAGE_SIZE, offset)
          : await listOperation({
              limit: COLLECTION_PAGE_SIZE,
              offset,
            });

      const pageProducts = this.extractProducts(result);
      let newProductsCount = 0;

      for (const product of pageProducts) {
        if (seenIds.has(product.id)) {
          continue;
        }

        seenIds.add(product.id);
        collectedProducts.push(product);
        newProductsCount += 1;
      }

      const resultRecord = this.asRecord(result);
      const reportedTotal = this.readTotal(resultRecord);

      if (reportedTotal !== undefined) {
        total = reportedTotal;
      }

      if (Array.isArray(result) || pageProducts.length === 0) {
        break;
      }

      if (total !== undefined && collectedProducts.length >= total) {
        break;
      }

      if (newProductsCount === 0) {
        break;
      }

      offset += Math.max(pageProducts.length, 1);
    }

    return {
      supported: true,
      products: collectedProducts,
    };
  }

  private readTotal(record: UnknownRecord | undefined): number | undefined {
    if (record === undefined) {
      return undefined;
    }

    for (const key of ['total', 'count', 'totalCount']) {
      const value = record[key];

      if (
        typeof value === 'number' &&
        Number.isFinite(value) &&
        value >= 0
      ) {
        return value;
      }
    }

    return undefined;
  }

  private deduplicateProducts(products: Product[]): Product[] {
    const seenIds = new Set<string>();
    const uniqueProducts: Product[] = [];

    for (const product of products) {
      if (seenIds.has(product.id)) {
        continue;
      }

      seenIds.add(product.id);
      uniqueProducts.push(cloneProduct(product));
    }

    return uniqueProducts;
  }

  private async persistNewProduct(product: Product): Promise<unknown> {
    const operationNames = [
      'create',
      'insert',
      'add',
      'save',
      'persist',
      'createProduct',
    ];
    const target = this.resolveWriteTarget(operationNames);
    const operation = this.findOperation(target, operationNames);

    if (operation === undefined) {
      throw new Error(
        'The configured product repository does not support create operations',
      );
    }

    if (operation.length >= 2) {
      return operation(product.id, product);
    }

    return operation(product);
  }

  private async persistExistingProduct(product: Product): Promise<unknown> {
    const operationNames = [
      'update',
      'replace',
      'modify',
      'put',
      'save',
      'updateProduct',
      'replaceProduct',
      'saveProduct',
    ];
    const target = this.resolveWriteTarget(operationNames);
    const operation = this.findOperation(target, operationNames);

    if (operation === undefined) {
      throw new Error(
        'The configured product repository does not support update operations',
      );
    }

    if (operation.length >= 2) {
      return operation(product.id, product);
    }

    return operation(product);
  }

  private async removePersistedProduct(
    id: string,
    product: Product,
  ): Promise<unknown> {
    const operationNames = [
      'deleteById',
      'removeById',
      'delete',
      'remove',
      'destroy',
      'deleteProduct',
      'removeProduct',
    ];
    const target = this.resolveWriteTarget(operationNames);
    const operation = this.findOperation(target, operationNames);

    if (operation === undefined) {
      throw new Error(
        'The configured product repository does not support delete operations',
      );
    }

    if (operation.length >= 2) {
      return operation(id, product);
    }

    return operation(id);
  }

  private resolveWriteTarget(operationNames: string[]): unknown {
    const secondaryPort: unknown = this.productWriter;

    if (
      secondaryPort !== this &&
      this.isProductWriter(secondaryPort) &&
      this.hasAnyOperation(secondaryPort, operationNames)
    ) {
      return secondaryPort;
    }

    return this.productRepository;
  }

  private isProductWriter(value: unknown): value is ProductWriter {
    return value !== null && typeof value === 'object';
  }

  private async resolvePersistedProduct(
    result: unknown,
    fallback: Product,
  ): Promise<Product> {
    const resultRecord = this.asRecord(result);

    if (
      result === false ||
      (resultRecord !== undefined &&
        (resultRecord.success === false ||
          resultRecord.created === false ||
          resultRecord.updated === false))
    ) {
      throw new Error('The product repository rejected the write operation');
    }

    const directProduct = this.extractProduct(result);

    if (directProduct !== null) {
      return directProduct;
    }

    const resultId = this.extractEntityId(result);
    const lookupId = resultId ?? fallback.id;
    const storedProduct = await this.findProductById(lookupId);

    if (storedProduct !== null) {
      return cloneProduct(storedProduct);
    }

    return cloneProduct(fallback);
  }

  private extractEntityId(value: unknown): string | undefined {
    if (typeof value === 'string') {
      return isValidProductId(value) ? value : undefined;
    }

    const record = this.asRecord(value);

    if (record === undefined) {
      return undefined;
    }

    const candidate = record.id ?? record.productId;

    return isValidProductId(candidate) ? candidate : undefined;
  }

  private indicatesMissingProduct(result: unknown): boolean {
    if (result === false) {
      return true;
    }

    if (typeof result === 'number' && result === 0) {
      return true;
    }

    const record = this.asRecord(result);

    if (record === undefined) {
      return false;
    }

    if (record.deleted === false || record.success === false) {
      return true;
    }

    for (const key of ['affected', 'count', 'deletedCount', 'deleted']) {
      if (typeof record[key] === 'number' && record[key] === 0) {
        return true;
      }
    }

    return false;
  }

  private async nextUniqueProductId(): Promise<string> {
    const repositoryCandidate = await this.requestRepositoryId();
    const candidates: Array<string | undefined> = [
      repositoryCandidate,
      ...Array.from({ length: 5 }, () => this.randomProductId()),
    ];

    for (const candidate of candidates) {
      if (!isValidProductId(candidate)) {
        continue;
      }

      const existingProduct = await this.findProductById(candidate);

      if (existingProduct === null) {
        return candidate;
      }
    }

    return this.randomProductId();
  }

  private async requestRepositoryId(): Promise<string | undefined> {
    const operation = this.findOperation(this.productRepository, [
      'nextId',
      'generateId',
      'nextIdentifier',
    ]);

    if (operation === undefined) {
      return undefined;
    }

    try {
      const result = await operation();

      if (typeof result === 'string') {
        return result;
      }

      if (typeof result === 'number' && Number.isFinite(result)) {
        return String(result);
      }

      const record = this.asRecord(result);

      if (record === undefined) {
        return undefined;
      }

      for (const key of ['id', 'nextId', 'value']) {
        const candidate = record[key];

        if (typeof candidate === 'string') {
          return candidate;
        }

        if (typeof candidate === 'number' && Number.isFinite(candidate)) {
          return String(candidate);
        }
      }

      return undefined;
    } catch {
      return undefined;
    }
  }

  private randomProductId(): string {
    return `prd-${randomUUID().replace(/-/g, '')}`;
  }

  private extractProducts(value: unknown, depth = 0): Product[] {
    if (depth > 4 || value === null || value === undefined) {
      return [];
    }

    if (Array.isArray(value)) {
      const products: Product[] = [];

      for (const entry of value) {
        const product = this.extractProduct(entry, depth + 1);

        if (product !== null) {
          products.push(product);
        }
      }

      return products;
    }

    const record = this.asRecord(value);

    if (record !== undefined) {
      for (const key of [
        'items',
        'products',
        'results',
        'content',
        'rows',
        'data',
        'result',
      ]) {
        if (!(key in record)) {
          continue;
        }

        const nestedProducts = this.extractProducts(
          record[key],
          depth + 1,
        );

        if (nestedProducts.length > 0) {
          return nestedProducts;
        }
      }
    }

    const singleProduct = this.extractProduct(value, depth + 1);

    return singleProduct === null ? [] : [singleProduct];
  }

  private extractProduct(value: unknown, depth = 0): Product | null {
    if (depth > 4 || value === null || value === undefined) {
      return null;
    }

    if (this.isProduct(value)) {
      return cloneProduct(value);
    }

    if (Array.isArray(value)) {
      for (const entry of value) {
        const product = this.extractProduct(entry, depth + 1);

        if (product !== null) {
          return product;
        }
      }

      return null;
    }

    const record = this.asRecord(value);

    if (record === undefined) {
      return null;
    }

    for (const key of ['product', 'item', 'entity', 'result', 'data']) {
      if (!(key in record)) {
        continue;
      }

      const product = this.extractProduct(record[key], depth + 1);

      if (product !== null) {
        return product;
      }
    }

    return null;
  }

  private isProduct(value: unknown): value is Product {
    const record = this.asRecord(value);

    if (record === undefined) {
      return false;
    }

    return (
      typeof record.id === 'string' &&
      typeof record.name === 'string' &&
      typeof record.price === 'number' &&
      Number.isFinite(record.price) &&
      typeof record.stock === 'number' &&
      Number.isFinite(record.stock)
    );
  }

  private findOperation(
    target: unknown,
    operationNames: string[],
  ): PortOperation | undefined {
    const record = this.asRecord(target);

    if (record === undefined) {
      return undefined;
    }

    for (const operationName of operationNames) {
      const candidate = record[operationName];

      if (typeof candidate === 'function') {
        return (candidate as PortOperation).bind(target);
      }
    }

    return undefined;
  }

  private hasAnyOperation(
    target: unknown,
    operationNames: string[],
  ): boolean {
    return this.findOperation(target, operationNames) !== undefined;
  }

  private asRecord(value: unknown): UnknownRecord | undefined {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return undefined;
    }

    return value as UnknownRecord;
  }
}

export default ProductWriteService;

// === ARCHIVO: src/infrastructure/http/controllers/product-write-controller.ts ===
import { NextFunction, Request, Response, Router } from 'express';

import { ProductNotFoundError } from '../../../domain/errors/product-not-found-error';
import { ValidationIssue } from '../../../domain/models/validation';
import { ProductPayloadValidator } from '../../../application/services/product-payload-validator';
import { ProductWriteService } from '../../../application/services/product-write-service';
import {
  ProductRequestValidator,
  ValidationError,
} from '../../../application/services/product-request-validator';

type RouteOptions = string | { basePath?: string; prefix?: string };

const DEFAULT_BASE_PATH = '/products';

/**
 * Adaptador HTTP de escritura. Convierte la petición en una llamada de
 * aplicación y serializa el resultado; los errores siempre continúan hacia
 * el middleware centralizado mediante next(error).
 */
export class ProductWriteController {
  private readonly writeService: ProductWriteService;
  private readonly payloadValidator: ProductPayloadValidator;
  private readonly idValidator = new ProductRequestValidator();

  constructor(first: object, second?: object) {
    const candidates: object[] = [first];

    if (second !== undefined) {
      candidates.push(second);
    }

    const service = candidates.find((candidate) => this.hasService(candidate));

    if (service === undefined) {
      throw new TypeError('ProductWriteController requires a ProductWriteService');
    }

    const validator = candidates.find((candidate) => this.hasValidator(candidate));

    this.writeService = service as ProductWriteService;
    this.payloadValidator =
      (validator as ProductPayloadValidator | undefined) ?? new ProductPayloadValidator();
  }

  registerWriteRoutes(router: Router, basePathOrOptions: RouteOptions = DEFAULT_BASE_PATH): void {
    if (router === null || router === undefined) {
      throw new TypeError('A valid Express router is required');
    }

    const collectionPath = this.normalizeBasePath(basePathOrOptions);
    const itemPath = `${collectionPath === '/' ? '' : collectionPath}/:id`;

    router.post(collectionPath, (req, res, next) => {
      void this.create(req, res, next);
    });

    router.put(itemPath, (req, res, next) => {
      void this.replace(req, res, next);
    });

    router.delete(itemPath, (req, res, next) => {
      void this.delete(req, res, next);
    });
  }

  register(router: Router, basePathOrOptions: RouteOptions = DEFAULT_BASE_PATH): void {
    this.registerWriteRoutes(router, basePathOrOptions);
  }

  createRouter(basePathOrOptions: RouteOptions = DEFAULT_BASE_PATH): Router {
    const router = Router();
    this.registerWriteRoutes(router, basePathOrOptions);
    return router;
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = this.extractPayload(req);
      const validation = this.payloadValidator.validateCreate(payload);

      if (!validation.valid) {
        throw new ValidationError(validation.issues);
      }

      const input = this.payloadValidator.normalizeCreate(payload);
      const product = await this.writeService.createProduct(input);

      res.status(201).json(product);
    } catch (error) {
      next(error);
    }
  }

  async createProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.create(req, res, next);
  }

  async replace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productId = this.idValidator.validateProductId(req.params);
      const payload = this.extractPayload(req);
      const validation = this.payloadValidator.validateUpdate(payload);

      if (!validation.valid) {
        throw new ValidationError(validation.issues);
      }

      const input = this.payloadValidator.normalizeUpdate(payload);
      const product = await this.writeService.replaceProduct(productId, input);

      if (product === undefined || product === null) {
        throw new ProductNotFoundError(productId);
      }

      res.status(200).json(product);
    } catch (error) {
      next(error);
    }
  }

  async replaceProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.replace(req, res, next);
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.replace(req, res, next);
  }

  async updateProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.replace(req, res, next);
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productId = this.idValidator.validateProductId(req.params);
      const result: unknown = await this.writeService.deleteProduct(productId);

      if (result === false) {
        throw new ProductNotFoundError(productId);
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.delete(req, res, next);
  }

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.delete(req, res, next);
  }

  private extractPayload(req: Request): unknown {
    const body: unknown = req?.body;

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      const issue: ValidationIssue = {
        field: 'body',
        code: 'INVALID_BODY',
        message: 'Request body must be a JSON object',
      };
      throw new ValidationError([issue]);
    }

    return body;
  }

  private normalizeBasePath(basePathOrOptions: RouteOptions): string {
    const configuredPath =
      typeof basePathOrOptions === 'string'
        ? basePathOrOptions
        : (basePathOrOptions.basePath ?? basePathOrOptions.prefix ?? DEFAULT_BASE_PATH);
    const trimmed = configuredPath.trim();

    if (trimmed.length === 0) {
      return DEFAULT_BASE_PATH;
    }

    const segments = trimmed.replace(/^\/+|\/+$/g, '');
    return segments.length === 0 ? '/' : `/${segments}`;
  }

  private hasService(candidate: object): boolean {
    const target = candidate as Record<string, unknown>;
    return (
      typeof target.createProduct === 'function' &&
      typeof target.replaceProduct === 'function' &&
      typeof target.deleteProduct === 'function'
    );
  }

  private hasValidator(candidate: object): boolean {
    const target = candidate as Record<string, unknown>;
    return (
      typeof target.validateCreate === 'function' &&
      typeof target.validateUpdate === 'function' &&
      typeof target.normalizeCreate === 'function' &&
      typeof target.normalizeUpdate === 'function'
    );
  }
}

export default ProductWriteController;

// === ARCHIVO: src/application/ports/error-responder.ts ===
import { HttpErrorResponse } from '../models/http-error-response';

/**
 * Representación neutral de una respuesta de error. La capa de
 * infraestructura decide cómo traducirla al mecanismo de transporte.
 */
export interface ErrorResponse {
  readonly statusCode: number;
  readonly body: HttpErrorResponse;
}

/**
 * Puerto de aplicación para convertir cualquier fallo en una respuesta
 * pública y normalizada, sin exponer detalles internos ni acoplarse a HTTP.
 */
export interface ErrorResponder {
  map(error: unknown, requestId: string): ErrorResponse;
}

/**
 * Alias explícito para los consumidores que nombran el contrato como puerto.
 */
export type ErrorResponderPort = ErrorResponder;

// === ARCHIVO: src/app.ts ===
import express, { ErrorRequestHandler, Express, RequestHandler } from 'express';
import { ProductRepository } from './application/ports/product-repository';
import { HttpErrorMapper } from './application/services/http-error-mapper';
import { ProductCatalog } from './application/services/product-catalog';
import { ProductPayloadValidator } from './application/services/product-payload-validator';
import { ProductRequestValidator } from './application/services/product-request-validator';
import { ProductWriteService } from './application/services/product-write-service';
import { ProductController } from './infrastructure/http/controllers/product-controller';
import { ProductWriteController } from './infrastructure/http/controllers/product-write-controller';
import { HttpErrorHandler } from './infrastructure/http/middleware/http-error-handler';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';

const JSON_BODY_LIMIT = '1mb';
const REQUEST_ID_MAX_LENGTH = 128;

let requestSequence = 0;

export interface ApplicationDependencies {
  productRepository?: ProductRepository;
}

/**
 * Genera identificadores de petición sin depender de primitivas criptográficas.
 * Combina el instante de arranque de la petición con un contador monotónico.
 */
function generateRequestId(): string {
  requestSequence += 1;
  return `req-${Date.now().toString(36)}-${requestSequence.toString(36)}`;
}

function firstHeaderValue(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function resolveRequestId(incoming: string | string[] | undefined): string {
  const incomingRequestId = firstHeaderValue(incoming);

  if (incomingRequestId !== undefined && incomingRequestId.trim().length > 0) {
    return incomingRequestId.trim().slice(0, REQUEST_ID_MAX_LENGTH);
  }

  return generateRequestId();
}

const requestIdMiddleware: RequestHandler = (req, res, next): void => {
  const requestId = resolveRequestId(req.headers['x-request-id']);

  res.locals.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);
  next();
};

const healthHandler: RequestHandler = (_req, res): void => {
  res.status(200).json({ status: 'ok' });
};

const routeNotFoundHandler: RequestHandler = (req, res): void => {
  const storedRequestId: unknown = res.locals.requestId;
  const requestId =
    typeof storedRequestId === 'string' ? storedRequestId : generateRequestId();

  res.status(404).json({
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `No route matches ${req.method} ${req.path}`,
      requestId,
    },
  });
};

/**
 * Composition root: instancia los adaptadores concretos y conecta los
 * controladores, casos de uso y middleware sin filtrar Express al dominio.
 * Las piezas de catálogo y de validación de consulta se consumen directamente
 * desde sus archivos dueños.
 */
export function createApp(
  dependencies: ApplicationDependencies = {},
): Express {
  const productRepository =
    dependencies.productRepository ?? new InMemoryProductRepository();
  const payloadValidator = new ProductPayloadValidator();
  const productWriteService = new ProductWriteService(productRepository);
  const productWriteController = new ProductWriteController(
    productWriteService,
    payloadValidator,
  );
  const errorHandler = new HttpErrorHandler(new HttpErrorMapper());

  const app = express();

  app.disable('x-powered-by');
  app.use(requestIdMiddleware);
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  // La sonda de salud no consulta el repositorio ni depende del catálogo.
  app.get('/health', healthHandler);

  const router = express.Router();
  new ProductController(
    new ProductCatalog(productRepository),
    new ProductRequestValidator(),
  ).registerRoutes(router);
  productWriteController.registerWriteRoutes(router);

  app.use(router);
  app.use(routeNotFoundHandler);

  // Se delega en handle() dentro de una función de error de Express en lugar de
  // invocar middleware() al arrancar: así el proceso levanta y el manejo de
  // errores solo se ejecuta cuando realmente ocurre un fallo en una petición.
  const errorMiddleware: ErrorRequestHandler = (error, req, res, next): void => {
    errorHandler.handle(error, req, res, next);
  };
  app.use(errorMiddleware);

  return app;
}

export const createApplication = createApp;

export default createApp;

// === ARCHIVO: src/server.ts ===
import { createServer } from 'node:http';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

export interface HttpServerOptions {
  port?: number;
  host?: string;
}

function assertValidPort(port: number): void {
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError(
      `PORT must be an integer between 0 and 65535; received "${port}"`,
    );
  }
}

export function resolvePort(
  rawValue: string | undefined = process.env.PORT,
): number {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue.trim());
  assertValidPort(port);
  return port;
}

function resolveHost(rawHost: string | undefined): string {
  const normalizedHost = rawHost?.trim();
  return normalizedHost !== undefined && normalizedHost.length > 0
    ? normalizedHost
    : DEFAULT_HOST;
}

function formatHostForUrl(host: string): string {
  return host.includes(':') && !host.startsWith('[') ? `[${host}]` : host;
}

export function createHttpServer(): Server {
  return createServer(createApp());
}

export function startServer(options: HttpServerOptions = {}): Server {
  const port = options.port ?? resolvePort();
  assertValidPort(port);

  const host = resolveHost(options.host ?? process.env.HOST);
  const server = createHttpServer();

  server.listen(port, host, () => {
    const address = server.address();
    const listeningPort =
      address !== null && typeof address === 'object'
        ? (address as AddressInfo).port
        : port;

    console.log(
      `[server] Product catalog API listening on http://${formatHostForUrl(host)}:${listeningPort}`,
    );
  });

  return server;
}

export default startServer;

// === ARCHIVO: src/main.ts ===
import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

const server = startServer();
let shuttingDown = false;

function shutdown(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`[server] Received ${signal}; closing the HTTP server`);

  const forcedExit = setTimeout(() => {
    console.error('[server] Graceful shutdown timed out');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS);

  forcedExit.unref();

  server.close((error?: Error) => {
    clearTimeout(forcedExit);

    if (error !== undefined) {
      console.error(
        `[server] Error while closing the HTTP server: ${error.message}`,
      );
      process.exitCode = 1;
      return;
    }

    console.log('[server] HTTP server closed');
    process.exitCode = 0;
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
```
