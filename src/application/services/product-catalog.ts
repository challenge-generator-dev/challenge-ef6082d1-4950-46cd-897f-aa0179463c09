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