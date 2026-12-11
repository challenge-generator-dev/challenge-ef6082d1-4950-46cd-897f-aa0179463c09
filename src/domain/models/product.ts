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