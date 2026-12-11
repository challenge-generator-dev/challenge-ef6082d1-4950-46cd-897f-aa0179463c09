import { Product } from '../../domain/models/product';

/**
 * Ventana de paginación ya normalizada. limit y offset siempre llegan con
 * valores válidos a los casos de uso.
 */
export interface ProductListQuery {
  limit: number;
  offset: number;
}

/**
 * Página de catálogo: total representa la cantidad completa antes de aplicar
 * la ventana, no solamente los elementos incluidos en items.
 */
export interface ProductListResult {
  items: Product[];
  total: number;
  limit: number;
  offset: number;
}

/**
 * Filtros opcionales que un adaptador de lectura puede soportar sin cambiar el
 * contrato básico de paginación.
 */
export interface CatalogQueryFilters {
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  onlyInStock?: boolean;
}

export type CatalogQuery = ProductListQuery & CatalogQueryFilters;

export type ProductListParams = ProductListQuery;

export type ProductPage = ProductListResult;

/**
 * Puerto de lectura del catálogo consumido por los adaptadores de entrada.
 * Mantiene a HTTP fuera de la aplicación y permite sustituir el caso de uso
 * por cualquier implementación que respete estas operaciones.
 */
export interface CatalogQueries {
  listProducts(query: ProductListQuery): Promise<ProductListResult>;

  getProductById(id: string): Promise<Product>;

  list?(
    query: ProductListQuery,
  ): ProductListResult | Promise<ProductListResult>;

  findById?(id: string): Product | null | Promise<Product | null>;
}