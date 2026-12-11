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