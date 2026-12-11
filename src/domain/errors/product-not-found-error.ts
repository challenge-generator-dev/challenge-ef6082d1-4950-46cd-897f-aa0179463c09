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