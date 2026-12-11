import { Product } from '../../domain/models/product';
import {
  CreateProductInput,
  UpdateProductInput,
} from '../models/product-input';
import { ProductListQuery, ProductListResult } from './catalog-queries';

/**
 * Los adaptadores pueden ser síncronos o asíncronos. El puerto admite ambas
 * formas para que la capa de aplicación no quede atada a una tecnología de
 * persistencia concreta.
 */
export type ProductRepositoryResult<T> = T | Promise<T>;

/**
 * Puerto de persistencia del catálogo. La aplicación depende de este contrato
 * y nunca de una colección, un ORM o un cliente concreto.
 */
export interface ProductRepository {
  list(query: ProductListQuery): ProductRepositoryResult<ProductListResult>;

  findById(id: string): ProductRepositoryResult<Product | null>;

  findAll?(): ProductRepositoryResult<Product[]>;

  findByName?(
    name: string,
    excludeId?: string,
  ): ProductRepositoryResult<Product | null>;

  existsByName?(
    name: string,
    excludeId?: string,
  ): ProductRepositoryResult<boolean>;

  count?(): ProductRepositoryResult<number>;

  create?(
    input: CreateProductInput,
    id?: string,
  ): ProductRepositoryResult<Product>;

  update?(
    id: string,
    input: UpdateProductInput,
  ): ProductRepositoryResult<Product | null>;

  delete?(id: string): ProductRepositoryResult<boolean>;
}