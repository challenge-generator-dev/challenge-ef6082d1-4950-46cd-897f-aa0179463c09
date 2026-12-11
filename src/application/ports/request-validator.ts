/**
 * Forma mínima de una consulta de colección ya validada. Los adaptadores HTTP
 * entregan valores crudos y el validador devuelve siempre enteros normalizados.
 */
export interface RequestListQuery {
  limit: number;
  offset: number;
}

/**
 * Puerto de entrada para validar peticiones HTTP sin acoplar la aplicación a
 * Express. Los métodos reciben unknown porque los query params y los parámetros
 * de ruta llegan como texto; la implementación decide cómo interpretarlos y
 * lanza un error de validación cuando no cumplen el contrato.
 */
export interface RequestValidator<
  TListQuery extends RequestListQuery = RequestListQuery,
  TIdentifier = string,
> {
  validateListQuery(query: unknown): TListQuery;

  validateProductId(params: unknown): TIdentifier;
}

/**
 * Nombres de las operaciones del puerto, útiles para adaptadores que resuelven
 * la validación de forma dinámica sin duplicar literales.
 */
export const REQUEST_VALIDATOR_OPERATIONS = {
  listQuery: 'validateListQuery',
  productId: 'validateProductId',
} as const;