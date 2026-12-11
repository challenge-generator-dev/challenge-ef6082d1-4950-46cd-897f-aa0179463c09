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