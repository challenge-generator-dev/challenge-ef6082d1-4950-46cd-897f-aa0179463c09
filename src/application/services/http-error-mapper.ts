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