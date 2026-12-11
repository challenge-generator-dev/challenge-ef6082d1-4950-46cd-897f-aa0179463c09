import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { Product } from '../domain/models/product';
import { ProductController } from '../infrastructure/http/controllers/product-controller';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory-product-repository';
import {
  ProductRequestValidator,
  ValidationError,
} from '../application/services/product-request-validator';

function createResponse() {
  const response: any = {};
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

function product(id: string, name: string): Product {
  return {
    id,
    name,
    price: 25,
    stock: 4,
  };
}

describe('p2 - adaptación de endpoints Express', () => {
  it('Lista el catálogo por HTTP', async () => {
    const result = {
      items: [product('prod-1', 'Teclado')],
      total: 1,
      limit: 10,
      offset: 20,
    };
    const catalogQueries = {
      listProducts: jest.fn().mockResolvedValue(result),
    };
    const requestValidator = {
      validateListQuery: jest
        .fn()
        .mockReturnValue({ limit: 10, offset: 20 }),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const req = { query: { limit: '10', offset: '20' } };
    const res = createResponse();
    const next = jest.fn();

    await controller.list(req as any, res, next);

    expect(requestValidator.validateListQuery).toHaveBeenCalledWith(req.query);
    expect(catalogQueries.listProducts).toHaveBeenCalledWith({
      limit: 10,
      offset: 20,
    });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(result);
    expect(next).not.toHaveBeenCalled();
  });

  it('Obtiene un producto por HTTP', async () => {
    const expectedProduct = product('prod-1', 'Teclado');
    const catalogQueries = {
      getProductById: jest.fn().mockResolvedValue(expectedProduct),
    };
    const requestValidator = {
      validateProductId: jest.fn().mockReturnValue('prod-1'),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const req = { params: { id: 'prod-1' } };
    const res = createResponse();
    const next = jest.fn();

    await controller.getById(req as any, res, next);

    expect(requestValidator.validateProductId).toHaveBeenCalledWith(req.params);
    expect(catalogQueries.getProductById).toHaveBeenCalledWith('prod-1');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expectedProduct);
    expect(next).not.toHaveBeenCalled();
  });

  it('Detiene una consulta HTTP inválida', async () => {
    const validationError = new ValidationError([
      {
        field: 'limit',
        code: 'OUT_OF_RANGE',
        message: 'The limit must be between 1 and 100',
      },
    ]);
    const catalogQueries = {
      listProducts: jest.fn(),
    };
    const requestValidator = {
      validateListQuery: jest.fn().mockImplementation(() => {
        throw validationError;
      }),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const res = createResponse();
    const next = jest.fn();

    await controller.list({ query: { limit: '0' } } as any, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(validationError);
    expect(catalogQueries.listProducts).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it('Deriva un producto inexistente al manejo central', async () => {
    const notFoundError = new ProductNotFoundError('prod-9');
    const catalogQueries = {
      getProductById: jest.fn().mockRejectedValue(notFoundError),
    };
    const requestValidator = {
      validateProductId: jest.fn().mockReturnValue('prod-9'),
    };
    const controller = new ProductController(
      catalogQueries as any,
      requestValidator as any,
    );
    const res = createResponse();
    const next = jest.fn();

    await controller.getById(
      { params: { id: 'prod-9' } } as any,
      res,
      next,
    );

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(notFoundError);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it('Registra las rutas del catálogo', () => {
    const controller = new ProductController(
      { listProducts: jest.fn(), getProductById: jest.fn() } as any,
      {
        validateListQuery: jest.fn(),
        validateProductId: jest.fn(),
      } as any,
    );
    const router = { get: jest.fn() };

    controller.registerRoutes(router as any);

    expect(router.get).toHaveBeenCalledWith(
      '/products',
      expect.any(Function),
    );
    expect(router.get).toHaveBeenCalledWith(
      '/products/:id',
      expect.any(Function),
    );
  });
});

describe('p3 - validación y normalización de entradas', () => {
  const validator = new ProductRequestValidator();

  it('Normaliza una paginación válida', () => {
    expect(validator.validateListQuery({ limit: '10', offset: '20' })).toEqual({
      limit: 10,
      offset: 20,
    });
  });

  it('Aplica la paginación predeterminada', () => {
    expect(validator.validateListQuery({})).toEqual({ limit: 20, offset: 0 });
  });

  it('Rechaza una consulta con paginación inválida', () => {
    for (const query of [{ limit: '0' }, { offset: '-1' }]) {
      let capturedError: unknown;

      try {
        validator.validateListQuery(query);
      } catch (error) {
        capturedError = error;
      }

      expect(capturedError).toBeInstanceOf(ValidationError);
      const validationError = capturedError as ValidationError;
      const expectedField = 'limit' in query ? 'limit' : 'offset';
      expect(
        validationError.issues.some((issue) => issue.field === expectedField),
      ).toBe(true);
    }
  });

  it('Rechaza un identificador malformado', () => {
    const invalidParams = [
      { id: '' },
      { id: 'a'.repeat(65) },
      { id: 'producto con espacios' },
    ];

    for (const params of invalidParams) {
      let capturedError: unknown;

      try {
        validator.validateProductId(params);
      } catch (error) {
        capturedError = error;
      }

      expect(capturedError).toBeInstanceOf(ValidationError);
      expect(
        (capturedError as ValidationError).issues.some(
          (issue) => issue.field === 'id',
        ),
      ).toBe(true);
    }
  });
});

describe('p4 - adaptador de persistencia en memoria', () => {
  const seed = [
    product('prod-1', 'Teclado'),
    product('prod-2', 'Mouse'),
    product('prod-3', 'Monitor'),
  ];

  it('Lista productos desde el adaptador', () => {
    const repository = new InMemoryProductRepository(seed);

    const result = repository.list({ limit: 2, offset: 1 });

    expect(result.items.map((item: Product) => item.id)).toEqual([
      'prod-2',
      'prod-3',
    ]);
    expect(result.total).toBe(3);
    expect(result.limit).toBe(2);
    expect(result.offset).toBe(1);
  });

  it('Encuentra un producto por identificador', () => {
    const repository = new InMemoryProductRepository(seed);

    expect(repository.findById('prod-1')).toEqual(seed[0]);
  });

  it('Devuelve null cuando el producto no existe', () => {
    const repository = new InMemoryProductRepository(seed);

    expect(repository.findById('prod-inexistente')).toBeNull();
  });
});