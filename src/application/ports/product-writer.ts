import { Product } from '../../domain/models/product';
import { ProductInput } from '../models/product-input';

/**
 * Identificador público de un producto. Se deriva del modelo para que los
 * adaptadores no dupliquen la definición del tipo.
 */
export type ProductId = Product['id'];

/**
 * Comando de reemplazo que agrupa el identificador de la ruta con los atributos
 * validados del cuerpo. Resulta útil para adaptadores que construyen la
 * operación antes de invocar el caso de uso.
 */
export interface ReplaceProductCommand {
  productId: ProductId;
  input: ProductInput;
}

/**
 * Puerto de entrada de los casos de uso de escritura del catálogo. Los
 * controladores HTTP dependen de esta abstracción y nunca del repositorio; las
 * reglas de unicidad, existencia y validación se resuelven en la implementación.
 */
export interface ProductWriter {
  createProduct(input: ProductInput): Promise<Product>;

  replaceProduct(
    productId: ProductId,
    input: ProductInput,
  ): Promise<Product>;

  deleteProduct(productId: ProductId): Promise<unknown>;
}

/**
 * Nombres de las operaciones de escritura, expuestos para que la capa HTTP
 * pueda invocar el puerto sin conocer la clase que lo implementa.
 */
export const PRODUCT_WRITER_OPERATIONS = {
  create: 'createProduct',
  replace: 'replaceProduct',
  delete: 'deleteProduct',
} as const;