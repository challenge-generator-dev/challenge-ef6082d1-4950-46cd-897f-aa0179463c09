// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import {
  Product,
  ProductAttributes,
  cloneProduct,
} from '../../domain/models/product';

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

const DEFAULT_LIMIT = 20;
const DEFAULT_OFFSET = 0;
const MAX_LIMIT = 100;

/**
 * Adaptador de persistencia en memoria. La semilla se copia al construirlo y
 * cada lectura devuelve nuevas instancias para que los consumidores no puedan
 * alterar el estado interno por accidente.
 */
export class InMemoryProductRepository {
  private readonly products = new Map<string, Product>();

  constructor(seedProducts: readonly Product[] = []) {
    for (const product of seedProducts) {
      if (product && typeof product.id === 'string') {
        this.products.set(product.id, cloneProduct(product));
      }
    }
  }

  list(query?: ProductListQuery): any {
    throw new Error('TODO(reto): list');
  }

  findById(id: string): any {
    throw new Error('TODO(reto): findById');
  }

  findAll(): any {
    throw new Error('TODO(reto): findAll');
  }

  findByName(
    name: string,
    excludeId?: string | { excludeId?: string },
  ): any {
    throw new Error('TODO(reto): findByName');
  }

  existsByName(
    name: string,
    excludeId?: string | { excludeId?: string },
  ): any {
    throw new Error('TODO(reto): existsByName');
  }

  count(): any {
    throw new Error('TODO(reto): count');
  }

  create(...args: any[]): any {
    throw new Error('TODO(reto): create');
  }

  save(...args: any[]): any {
    throw new Error('TODO(reto): save');
  }

  insert(...args: any[]): any {
    throw new Error('TODO(reto): insert');
  }

  persist(...args: any[]): any {
    throw new Error('TODO(reto): persist');
  }

  update(...args: any[]): any {
    throw new Error('TODO(reto): update');
  }

  replace(...args: any[]): any {
    throw new Error('TODO(reto): replace');
  }

  delete(...args: any[]): any {
    throw new Error('TODO(reto): delete');
  }

  deleteById(id: string): any {
    throw new Error('TODO(reto): deleteById');
  }

  remove(...args: any[]): any {
    throw new Error('TODO(reto): remove');
  }

  removeById(id: string): any {
    throw new Error('TODO(reto): removeById');
  }

  clear(): void {
    throw new Error('TODO(reto): clear');
  }

  nextId(): string {
    throw new Error('TODO(reto): nextId');
  }

  private normalizeQuery(query?: ProductListQuery): ProductListQuery {
    throw new Error('TODO(reto): normalizeQuery');
  }

  private parseInteger(value: unknown): number | null {
    throw new Error('TODO(reto): parseInteger');
  }

  private toProduct(args: unknown[]): Product | null {
    throw new Error('TODO(reto): toProduct');
  }

  private isProduct(value: unknown): value is Product {
    throw new Error('TODO(reto): isProduct');
  }

  private isAttributes(value: unknown): value is ProductAttributes {
    throw new Error('TODO(reto): isAttributes');
  }

  private normalizeAttributes(
    attributes: ProductAttributes,
  ): ProductAttributes {
    throw new Error('TODO(reto): normalizeAttributes');
  }
}