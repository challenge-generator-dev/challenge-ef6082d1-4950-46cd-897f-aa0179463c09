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