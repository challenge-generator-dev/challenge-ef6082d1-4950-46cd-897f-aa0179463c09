import { NextFunction, Request, Response, Router } from 'express';

import { ProductNotFoundError } from '../../../domain/errors/product-not-found-error';
import { ValidationIssue } from '../../../domain/models/validation';
import { ProductPayloadValidator } from '../../../application/services/product-payload-validator';
import { ProductWriteService } from '../../../application/services/product-write-service';
import {
  ProductRequestValidator,
  ValidationError,
} from '../../../application/services/product-request-validator';

type RouteOptions = string | { basePath?: string; prefix?: string };

const DEFAULT_BASE_PATH = '/products';

/**
 * Adaptador HTTP de escritura. Convierte la petición en una llamada de
 * aplicación y serializa el resultado; los errores siempre continúan hacia
 * el middleware centralizado mediante next(error).
 */
export class ProductWriteController {
  private readonly writeService: ProductWriteService;
  private readonly payloadValidator: ProductPayloadValidator;
  private readonly idValidator = new ProductRequestValidator();

  constructor(first: object, second?: object) {
    const candidates: object[] = [first];

    if (second !== undefined) {
      candidates.push(second);
    }

    const service = candidates.find((candidate) => this.hasService(candidate));

    if (service === undefined) {
      throw new TypeError('ProductWriteController requires a ProductWriteService');
    }

    const validator = candidates.find((candidate) => this.hasValidator(candidate));

    this.writeService = service as ProductWriteService;
    this.payloadValidator =
      (validator as ProductPayloadValidator | undefined) ?? new ProductPayloadValidator();
  }

  registerWriteRoutes(router: Router, basePathOrOptions: RouteOptions = DEFAULT_BASE_PATH): void {
    if (router === null || router === undefined) {
      throw new TypeError('A valid Express router is required');
    }

    const collectionPath = this.normalizeBasePath(basePathOrOptions);
    const itemPath = `${collectionPath === '/' ? '' : collectionPath}/:id`;

    router.post(collectionPath, (req, res, next) => {
      void this.create(req, res, next);
    });

    router.put(itemPath, (req, res, next) => {
      void this.replace(req, res, next);
    });

    router.delete(itemPath, (req, res, next) => {
      void this.delete(req, res, next);
    });
  }

  register(router: Router, basePathOrOptions: RouteOptions = DEFAULT_BASE_PATH): void {
    this.registerWriteRoutes(router, basePathOrOptions);
  }

  createRouter(basePathOrOptions: RouteOptions = DEFAULT_BASE_PATH): Router {
    const router = Router();
    this.registerWriteRoutes(router, basePathOrOptions);
    return router;
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const payload = this.extractPayload(req);
      const validation = this.payloadValidator.validateCreate(payload);

      if (!validation.valid) {
        throw new ValidationError(validation.issues);
      }

      const input = this.payloadValidator.normalizeCreate(payload);
      const product = await this.writeService.createProduct(input);

      res.status(201).json(product);
    } catch (error) {
      next(error);
    }
  }

  async createProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.create(req, res, next);
  }

  async replace(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productId = this.idValidator.validateProductId(req.params);
      const payload = this.extractPayload(req);
      const validation = this.payloadValidator.validateUpdate(payload);

      if (!validation.valid) {
        throw new ValidationError(validation.issues);
      }

      const input = this.payloadValidator.normalizeUpdate(payload);
      const product = await this.writeService.replaceProduct(productId, input);

      if (product === undefined || product === null) {
        throw new ProductNotFoundError(productId);
      }

      res.status(200).json(product);
    } catch (error) {
      next(error);
    }
  }

  async replaceProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.replace(req, res, next);
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.replace(req, res, next);
  }

  async updateProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.replace(req, res, next);
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productId = this.idValidator.validateProductId(req.params);
      const result: unknown = await this.writeService.deleteProduct(productId);

      if (result === false) {
        throw new ProductNotFoundError(productId);
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async deleteProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.delete(req, res, next);
  }

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.delete(req, res, next);
  }

  private extractPayload(req: Request): unknown {
    const body: unknown = req?.body;

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      const issue: ValidationIssue = {
        field: 'body',
        code: 'INVALID_BODY',
        message: 'Request body must be a JSON object',
      };
      throw new ValidationError([issue]);
    }

    return body;
  }

  private normalizeBasePath(basePathOrOptions: RouteOptions): string {
    const configuredPath =
      typeof basePathOrOptions === 'string'
        ? basePathOrOptions
        : (basePathOrOptions.basePath ?? basePathOrOptions.prefix ?? DEFAULT_BASE_PATH);
    const trimmed = configuredPath.trim();

    if (trimmed.length === 0) {
      return DEFAULT_BASE_PATH;
    }

    const segments = trimmed.replace(/^\/+|\/+$/g, '');
    return segments.length === 0 ? '/' : `/${segments}`;
  }

  private hasService(candidate: object): boolean {
    const target = candidate as Record<string, unknown>;
    return (
      typeof target.createProduct === 'function' &&
      typeof target.replaceProduct === 'function' &&
      typeof target.deleteProduct === 'function'
    );
  }

  private hasValidator(candidate: object): boolean {
    const target = candidate as Record<string, unknown>;
    return (
      typeof target.validateCreate === 'function' &&
      typeof target.validateUpdate === 'function' &&
      typeof target.normalizeCreate === 'function' &&
      typeof target.normalizeUpdate === 'function'
    );
  }
}

export default ProductWriteController;