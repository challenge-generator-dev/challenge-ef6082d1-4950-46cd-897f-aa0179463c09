import {
  ProductCatalog,
  ProductListQuery,
  ProductListResult,
} from '../application/services/product-catalog';
import { ProductRepository } from '../application/ports/product-repository';
import { CatalogUnavailableError } from '../domain/errors/catalog-unavailable-error';
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { Product } from '../domain/models/product';

describe('ProductCatalog', () => {
  const query: ProductListQuery = { limit: 20, offset: 0 };

  const keyboard: Product = {
    id: 'prod-1',
    name: 'Mechanical keyboard',
    price: 120,
    stock: 8,
  };

  const mouse: Product = {
    id: 'prod-2',
    name: 'Wireless mouse',
    price: 45,
    stock: 15,
  };

  function repositoryWith(
    list: jest.Mock,
    findById: jest.Mock,
  ): ProductRepository {
    return { list, findById } as unknown as ProductRepository;
  }

  it('Lista los productos disponibles', async () => {
    const repositoryResult: ProductListResult = {
      items: [keyboard, mouse],
      total: 2,
      limit: 20,
      offset: 0,
    };
    const list = jest.fn().mockResolvedValue(repositoryResult);
    const catalog = new ProductCatalog(repositoryWith(list, jest.fn()));

    await expect(catalog.listProducts(query)).resolves.toEqual(repositoryResult);
    expect(list).toHaveBeenCalledTimes(1);
    expect(list).toHaveBeenCalledWith(query);
  });

  it('Devuelve un catálogo vacío sin error', async () => {
    const emptyResult: ProductListResult = {
      items: [],
      total: 0,
      limit: 20,
      offset: 0,
    };
    const catalog = new ProductCatalog(
      repositoryWith(jest.fn().mockResolvedValue(emptyResult), jest.fn()),
    );

    await expect(catalog.listProducts(query)).resolves.toEqual({
      items: [],
      total: 0,
      limit: 20,
      offset: 0,
    });
  });

  it('Obtiene un producto existente', async () => {
    const findById = jest.fn().mockResolvedValue(keyboard);
    const catalog = new ProductCatalog(repositoryWith(jest.fn(), findById));

    await expect(catalog.getProductById('prod-1')).resolves.toBe(keyboard);
    expect(findById).toHaveBeenCalledWith('prod-1');
  });

  it('Rechaza la consulta de un producto inexistente', async () => {
    const catalog = new ProductCatalog(
      repositoryWith(jest.fn(), jest.fn().mockResolvedValue(null)),
    );

    const error = await catalog
      .getProductById('missing-product')
      .then(
        () => undefined,
        (reason: unknown) => reason,
      );

    expect(error).toBeInstanceOf(ProductNotFoundError);
    expect((error as ProductNotFoundError).productId).toBe('missing-product');
  });

  it('Aísla un fallo del repositorio', async () => {
    const sensitiveMessage =
      'connection failed for user=admin password=super-secret';
    const catalog = new ProductCatalog(
      repositoryWith(
        jest.fn().mockRejectedValue(new Error(sensitiveMessage)),
        jest.fn(),
      ),
    );

    const error = await catalog.listProducts(query).then(
      () => undefined,
      (reason: unknown) => reason,
    );

    expect(error).toBeInstanceOf(CatalogUnavailableError);
    expect((error as Error).message).not.toContain('super-secret');
    expect(JSON.stringify(error)).not.toContain('super-secret');
    expect((error as { cause?: unknown }).cause).toBeUndefined();
  });
});