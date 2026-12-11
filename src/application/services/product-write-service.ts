import { randomUUID } from 'crypto';

import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import {
  cloneProduct,
  isValidProductId,
  normalizeProductName,
  validateProduct,
  validateProductAttributes,
} from '../../domain/models/product';
import type {
  Product,
  ProductAttributes,
} from '../../domain/models/product';
import type { ValidationIssue } from '../../domain/models/validation';
import type { ProductInput } from '../models/product-input';
import type { ProductRepository } from '../ports/product-repository';
import type { ProductWriter } from '../ports/product-writer';
import { ValidationError } from './product-request-validator';

type PortOperation = (...args: any[]) => any;
type UnknownRecord = Record<string, unknown>;

interface ProductCollection {
  supported: boolean;
  products: Product[];
}

const COLLECTION_PAGE_SIZE = 100;
const MAX_COLLECTION_PAGES = 1000;

/**
 * Casos de uso de escritura del catálogo.
 *
 * El servicio no conoce Express ni una implementación concreta de persistencia:
 * normaliza la entrada, aplica las reglas de unicidad y delega la escritura en
 * el puerto disponible. Las operaciones pueden ser síncronas o asíncronas.
 */
export class ProductWriteService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly productWriter?: unknown,
  ) {}

  async createProduct(input: ProductInput): Promise<Product> {
    const attributes = this.validateAndNormalizeInput(input);

    await this.ensureUniqueName(attributes.name);

    const product = await this.buildNewProduct(attributes);
    const persistedResult = await this.persistNewProduct(product);

    return this.resolvePersistedProduct(persistedResult, product);
  }

  async replaceProduct(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    const target = this.resolveIdentityAndInput(idOrProduct, input);
    const id = this.requireValidProductId(target.id);
    const attributes = this.validateAndNormalizeInput(target.input);
    const existingProduct = await this.findProductById(id);

    if (existingProduct === null) {
      throw new ProductNotFoundError(id);
    }

    await this.ensureUniqueName(attributes.name, id);

    const replacement: Product = {
      id,
      name: attributes.name,
      price: attributes.price,
      stock: attributes.stock,
    };

    const validation = validateProduct(replacement);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    const persistedResult = await this.persistExistingProduct(replacement);

    return this.resolvePersistedProduct(persistedResult, replacement);
  }

  async deleteProduct(idOrProduct: string | Product): Promise<any> {
    const id = this.requireValidProductId(this.extractProductId(idOrProduct));
    const existingProduct = await this.findProductById(id);

    if (existingProduct === null) {
      throw new ProductNotFoundError(id);
    }

    const deletionResult = await this.removePersistedProduct(
      id,
      existingProduct,
    );

    if (this.indicatesMissingProduct(deletionResult)) {
      throw new ProductNotFoundError(id);
    }

    return true;
  }

  async create(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async add(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async insert(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async addProduct(input: ProductInput): Promise<Product> {
    return this.createProduct(input);
  }

  async update(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async replace(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async updateProduct(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async modifyProduct(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): Promise<Product> {
    return this.replaceProduct(idOrProduct, input);
  }

  async save(product: Product): Promise<Product> {
    const record = this.asRecord(product);
    const candidateId = record?.id;

    if (isValidProductId(candidateId)) {
      const existingProduct = await this.findProductById(candidateId);

      if (existingProduct !== null) {
        return this.replaceProduct(candidateId, product);
      }
    }

    return this.createProduct(product);
  }

  async saveProduct(
    productOrId: Product | ProductInput | string,
    input?: ProductInput,
  ): Promise<Product> {
    if (typeof productOrId === 'string') {
      return this.replaceProduct(productOrId, input as ProductInput);
    }

    const record = this.asRecord(productOrId);

    if (record !== undefined && isValidProductId(record.id)) {
      return this.save(productOrId as Product);
    }

    return this.createProduct(productOrId as ProductInput);
  }

  async write(product: Product): Promise<Product> {
    return this.save(product);
  }

  async persist(product: Product): Promise<Product> {
    return this.save(product);
  }

  async delete(idOrProduct: string | Product): Promise<any> {
    return this.deleteProduct(idOrProduct);
  }

  async remove(idOrProduct: string | Product): Promise<any> {
    return this.deleteProduct(idOrProduct);
  }

  async removeProduct(idOrProduct: string | Product): Promise<any> {
    return this.deleteProduct(idOrProduct);
  }

  async deleteById(id: string): Promise<any> {
    return this.deleteProduct(id);
  }

  async removeById(id: string): Promise<any> {
    return this.deleteProduct(id);
  }

  private validateAndNormalizeInput(input: ProductInput): ProductAttributes {
    const inputRecord = this.asRecord(input);
    const rawName = inputRecord?.name;
    const normalizedName =
      typeof rawName === 'string' ? normalizeProductName(rawName) : rawName;

    const candidate = {
      name: normalizedName,
      price: inputRecord?.price,
      stock: inputRecord?.stock,
    } as unknown as ProductAttributes;

    const validation = validateProductAttributes(candidate);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return {
      name: normalizeProductName(candidate.name),
      price: candidate.price,
      stock: candidate.stock,
    };
  }

  private requireValidProductId(id: unknown): string {
    if (!isValidProductId(id)) {
      const issues: ValidationIssue[] = [
        {
          field: 'id',
          code: 'INVALID_FORMAT',
          message:
            'Product id must contain between 1 and 64 letters, digits, underscores or hyphens',
        },
      ];

      throw new ValidationError(issues);
    }

    return id;
  }

  private resolveIdentityAndInput(
    idOrProduct: string | Product,
    input?: ProductInput,
  ): { id: unknown; input: ProductInput } {
    if (typeof idOrProduct === 'string') {
      return {
        id: idOrProduct,
        input: input as ProductInput,
      };
    }

    const productRecord = this.asRecord(idOrProduct);

    return {
      id: productRecord?.id,
      input: (input ?? idOrProduct) as ProductInput,
    };
  }

  private extractProductId(idOrProduct: string | Product): unknown {
    if (typeof idOrProduct === 'string') {
      return idOrProduct;
    }

    return this.asRecord(idOrProduct)?.id;
  }

  private async buildNewProduct(
    attributes: ProductAttributes,
  ): Promise<Product> {
    const id = await this.nextUniqueProductId();
    const product: Product = {
      id,
      name: attributes.name,
      price: attributes.price,
      stock: attributes.stock,
    };

    const validation = validateProduct(product);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return cloneProduct(product);
  }

  private async ensureUniqueName(
    name: string,
    excludeId?: string,
  ): Promise<void> {
    const canonicalName = this.canonicalizeName(name);
    const collection = await this.loadProductCollection();

    if (collection.supported) {
      const duplicate = collection.products.find(
        (product) =>
          product.id !== excludeId &&
          this.canonicalizeName(product.name) === canonicalName,
      );

      if (duplicate !== undefined) {
        throw new DuplicateProductNameError(name);
      }

      return;
    }

    const findByNameOperation = this.findOperation(this.productRepository, [
      'findByName',
      'getByName',
      'findOneByName',
    ]);

    if (findByNameOperation !== undefined) {
      const foundProducts = this.extractProducts(
        await findByNameOperation(name),
      );
      const duplicate = foundProducts.find(
        (product) =>
          product.id !== excludeId &&
          this.canonicalizeName(product.name) === canonicalName,
      );

      if (duplicate !== undefined) {
        throw new DuplicateProductNameError(name);
      }
    }

    const existsOperation = this.findOperation(this.productRepository, [
      'existsByName',
      'existsName',
      'hasName',
    ]);

    if (existsOperation === undefined) {
      return;
    }

    const existenceResult = await existsOperation(name, excludeId);

    if (
      await this.indicatesExistingName(
        existenceResult,
        name,
        excludeId,
        canonicalName,
      )
    ) {
      throw new DuplicateProductNameError(name);
    }
  }

  private async indicatesExistingName(
    result: unknown,
    name: string,
    excludeId: string | undefined,
    canonicalName: string,
  ): Promise<boolean> {
    if (result === true) {
      if (excludeId !== undefined) {
        const findByNameOperation = this.findOperation(
          this.productRepository,
          ['findByName', 'getByName', 'findOneByName'],
        );

        if (findByNameOperation !== undefined) {
          const foundProduct = this.extractProduct(
            await findByNameOperation(name, excludeId),
          );

          if (foundProduct !== null) {
            return foundProduct.id !== excludeId;
          }

          return false;
        }
      }

      return true;
    }

    if (result === false || result === null || result === undefined) {
      return false;
    }

    const product = this.extractProduct(result);

    if (product !== null) {
      return (
        product.id !== excludeId &&
        this.canonicalizeName(product.name) === canonicalName
      );
    }

    const record = this.asRecord(result);

    if (record === undefined) {
      return false;
    }

    for (const key of ['exists', 'found', 'duplicate']) {
      if (typeof record[key] === 'boolean') {
        return record[key] as boolean;
      }
    }

    return false;
  }

  private canonicalizeName(name: string): string {
    return normalizeProductName(name).toLowerCase();
  }

  private async findProductById(id: string): Promise<Product | null> {
    const findOperation = this.findOperation(this.productRepository, [
      'findById',
      'getById',
      'findOne',
      'find',
      'get',
    ]);

    if (findOperation !== undefined) {
      try {
        const result = await findOperation(id);
        const product = this.extractProduct(result);

        if (product !== null && product.id === id) {
          return product;
        }

        if (result === null || result === undefined || result === false) {
          return null;
        }
      } catch (error) {
        if (error instanceof ProductNotFoundError) {
          return null;
        }

        throw error;
      }
    }

    const collection = await this.loadProductCollection();

    return (
      collection.products.find((product) => product.id === id) ?? null
    );
  }

  private async loadProductCollection(): Promise<ProductCollection> {
    const findAllOperation = this.findOperation(this.productRepository, [
      'findAll',
      'getAll',
      'all',
    ]);

    if (findAllOperation !== undefined) {
      const result = await findAllOperation();

      return {
        supported: true,
        products: this.deduplicateProducts(this.extractProducts(result)),
      };
    }

    const listOperation = this.findOperation(this.productRepository, [
      'list',
      'listProducts',
      'paginate',
    ]);

    if (listOperation === undefined) {
      return {
        supported: false,
        products: [],
      };
    }

    const collectedProducts: Product[] = [];
    const seenIds = new Set<string>();
    let offset = 0;
    let total: number | undefined;

    for (let page = 0; page < MAX_COLLECTION_PAGES; page += 1) {
      const result =
        listOperation.length >= 2
          ? await listOperation(COLLECTION_PAGE_SIZE, offset)
          : await listOperation({
              limit: COLLECTION_PAGE_SIZE,
              offset,
            });

      const pageProducts = this.extractProducts(result);
      let newProductsCount = 0;

      for (const product of pageProducts) {
        if (seenIds.has(product.id)) {
          continue;
        }

        seenIds.add(product.id);
        collectedProducts.push(product);
        newProductsCount += 1;
      }

      const resultRecord = this.asRecord(result);
      const reportedTotal = this.readTotal(resultRecord);

      if (reportedTotal !== undefined) {
        total = reportedTotal;
      }

      if (Array.isArray(result) || pageProducts.length === 0) {
        break;
      }

      if (total !== undefined && collectedProducts.length >= total) {
        break;
      }

      if (newProductsCount === 0) {
        break;
      }

      offset += Math.max(pageProducts.length, 1);
    }

    return {
      supported: true,
      products: collectedProducts,
    };
  }

  private readTotal(record: UnknownRecord | undefined): number | undefined {
    if (record === undefined) {
      return undefined;
    }

    for (const key of ['total', 'count', 'totalCount']) {
      const value = record[key];

      if (
        typeof value === 'number' &&
        Number.isFinite(value) &&
        value >= 0
      ) {
        return value;
      }
    }

    return undefined;
  }

  private deduplicateProducts(products: Product[]): Product[] {
    const seenIds = new Set<string>();
    const uniqueProducts: Product[] = [];

    for (const product of products) {
      if (seenIds.has(product.id)) {
        continue;
      }

      seenIds.add(product.id);
      uniqueProducts.push(cloneProduct(product));
    }

    return uniqueProducts;
  }

  private async persistNewProduct(product: Product): Promise<unknown> {
    const operationNames = [
      'create',
      'insert',
      'add',
      'save',
      'persist',
      'createProduct',
    ];
    const target = this.resolveWriteTarget(operationNames);
    const operation = this.findOperation(target, operationNames);

    if (operation === undefined) {
      throw new Error(
        'The configured product repository does not support create operations',
      );
    }

    if (operation.length >= 2) {
      return operation(product.id, product);
    }

    return operation(product);
  }

  private async persistExistingProduct(product: Product): Promise<unknown> {
    const operationNames = [
      'update',
      'replace',
      'modify',
      'put',
      'save',
      'updateProduct',
      'replaceProduct',
      'saveProduct',
    ];
    const target = this.resolveWriteTarget(operationNames);
    const operation = this.findOperation(target, operationNames);

    if (operation === undefined) {
      throw new Error(
        'The configured product repository does not support update operations',
      );
    }

    if (operation.length >= 2) {
      return operation(product.id, product);
    }

    return operation(product);
  }

  private async removePersistedProduct(
    id: string,
    product: Product,
  ): Promise<unknown> {
    const operationNames = [
      'deleteById',
      'removeById',
      'delete',
      'remove',
      'destroy',
      'deleteProduct',
      'removeProduct',
    ];
    const target = this.resolveWriteTarget(operationNames);
    const operation = this.findOperation(target, operationNames);

    if (operation === undefined) {
      throw new Error(
        'The configured product repository does not support delete operations',
      );
    }

    if (operation.length >= 2) {
      return operation(id, product);
    }

    return operation(id);
  }

  private resolveWriteTarget(operationNames: string[]): unknown {
    const secondaryPort: unknown = this.productWriter;

    if (
      secondaryPort !== this &&
      this.isProductWriter(secondaryPort) &&
      this.hasAnyOperation(secondaryPort, operationNames)
    ) {
      return secondaryPort;
    }

    return this.productRepository;
  }

  private isProductWriter(value: unknown): value is ProductWriter {
    return value !== null && typeof value === 'object';
  }

  private async resolvePersistedProduct(
    result: unknown,
    fallback: Product,
  ): Promise<Product> {
    const resultRecord = this.asRecord(result);

    if (
      result === false ||
      (resultRecord !== undefined &&
        (resultRecord.success === false ||
          resultRecord.created === false ||
          resultRecord.updated === false))
    ) {
      throw new Error('The product repository rejected the write operation');
    }

    const directProduct = this.extractProduct(result);

    if (directProduct !== null) {
      return directProduct;
    }

    const resultId = this.extractEntityId(result);
    const lookupId = resultId ?? fallback.id;
    const storedProduct = await this.findProductById(lookupId);

    if (storedProduct !== null) {
      return cloneProduct(storedProduct);
    }

    return cloneProduct(fallback);
  }

  private extractEntityId(value: unknown): string | undefined {
    if (typeof value === 'string') {
      return isValidProductId(value) ? value : undefined;
    }

    const record = this.asRecord(value);

    if (record === undefined) {
      return undefined;
    }

    const candidate = record.id ?? record.productId;

    return isValidProductId(candidate) ? candidate : undefined;
  }

  private indicatesMissingProduct(result: unknown): boolean {
    if (result === false) {
      return true;
    }

    if (typeof result === 'number' && result === 0) {
      return true;
    }

    const record = this.asRecord(result);

    if (record === undefined) {
      return false;
    }

    if (record.deleted === false || record.success === false) {
      return true;
    }

    for (const key of ['affected', 'count', 'deletedCount', 'deleted']) {
      if (typeof record[key] === 'number' && record[key] === 0) {
        return true;
      }
    }

    return false;
  }

  private async nextUniqueProductId(): Promise<string> {
    const repositoryCandidate = await this.requestRepositoryId();
    const candidates: Array<string | undefined> = [
      repositoryCandidate,
      ...Array.from({ length: 5 }, () => this.randomProductId()),
    ];

    for (const candidate of candidates) {
      if (!isValidProductId(candidate)) {
        continue;
      }

      const existingProduct = await this.findProductById(candidate);

      if (existingProduct === null) {
        return candidate;
      }
    }

    return this.randomProductId();
  }

  private async requestRepositoryId(): Promise<string | undefined> {
    const operation = this.findOperation(this.productRepository, [
      'nextId',
      'generateId',
      'nextIdentifier',
    ]);

    if (operation === undefined) {
      return undefined;
    }

    try {
      const result = await operation();

      if (typeof result === 'string') {
        return result;
      }

      if (typeof result === 'number' && Number.isFinite(result)) {
        return String(result);
      }

      const record = this.asRecord(result);

      if (record === undefined) {
        return undefined;
      }

      for (const key of ['id', 'nextId', 'value']) {
        const candidate = record[key];

        if (typeof candidate === 'string') {
          return candidate;
        }

        if (typeof candidate === 'number' && Number.isFinite(candidate)) {
          return String(candidate);
        }
      }

      return undefined;
    } catch {
      return undefined;
    }
  }

  private randomProductId(): string {
    return `prd-${randomUUID().replace(/-/g, '')}`;
  }

  private extractProducts(value: unknown, depth = 0): Product[] {
    if (depth > 4 || value === null || value === undefined) {
      return [];
    }

    if (Array.isArray(value)) {
      const products: Product[] = [];

      for (const entry of value) {
        const product = this.extractProduct(entry, depth + 1);

        if (product !== null) {
          products.push(product);
        }
      }

      return products;
    }

    const record = this.asRecord(value);

    if (record !== undefined) {
      for (const key of [
        'items',
        'products',
        'results',
        'content',
        'rows',
        'data',
        'result',
      ]) {
        if (!(key in record)) {
          continue;
        }

        const nestedProducts = this.extractProducts(
          record[key],
          depth + 1,
        );

        if (nestedProducts.length > 0) {
          return nestedProducts;
        }
      }
    }

    const singleProduct = this.extractProduct(value, depth + 1);

    return singleProduct === null ? [] : [singleProduct];
  }

  private extractProduct(value: unknown, depth = 0): Product | null {
    if (depth > 4 || value === null || value === undefined) {
      return null;
    }

    if (this.isProduct(value)) {
      return cloneProduct(value);
    }

    if (Array.isArray(value)) {
      for (const entry of value) {
        const product = this.extractProduct(entry, depth + 1);

        if (product !== null) {
          return product;
        }
      }

      return null;
    }

    const record = this.asRecord(value);

    if (record === undefined) {
      return null;
    }

    for (const key of ['product', 'item', 'entity', 'result', 'data']) {
      if (!(key in record)) {
        continue;
      }

      const product = this.extractProduct(record[key], depth + 1);

      if (product !== null) {
        return product;
      }
    }

    return null;
  }

  private isProduct(value: unknown): value is Product {
    const record = this.asRecord(value);

    if (record === undefined) {
      return false;
    }

    return (
      typeof record.id === 'string' &&
      typeof record.name === 'string' &&
      typeof record.price === 'number' &&
      Number.isFinite(record.price) &&
      typeof record.stock === 'number' &&
      Number.isFinite(record.stock)
    );
  }

  private findOperation(
    target: unknown,
    operationNames: string[],
  ): PortOperation | undefined {
    const record = this.asRecord(target);

    if (record === undefined) {
      return undefined;
    }

    for (const operationName of operationNames) {
      const candidate = record[operationName];

      if (typeof candidate === 'function') {
        return (candidate as PortOperation).bind(target);
      }
    }

    return undefined;
  }

  private hasAnyOperation(
    target: unknown,
    operationNames: string[],
  ): boolean {
    return this.findOperation(target, operationNames) !== undefined;
  }

  private asRecord(value: unknown): UnknownRecord | undefined {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return undefined;
    }

    return value as UnknownRecord;
  }
}

export default ProductWriteService;