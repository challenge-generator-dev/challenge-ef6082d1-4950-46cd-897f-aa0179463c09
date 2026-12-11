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