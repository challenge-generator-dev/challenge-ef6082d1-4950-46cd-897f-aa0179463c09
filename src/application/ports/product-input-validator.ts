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