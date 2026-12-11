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