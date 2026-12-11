import express, { ErrorRequestHandler, Express, RequestHandler } from 'express';
import { ProductRepository } from './application/ports/product-repository';
import { HttpErrorMapper } from './application/services/http-error-mapper';
import { ProductCatalog } from './application/services/product-catalog';
import { ProductPayloadValidator } from './application/services/product-payload-validator';
import { ProductRequestValidator } from './application/services/product-request-validator';
import { ProductWriteService } from './application/services/product-write-service';
import { ProductController } from './infrastructure/http/controllers/product-controller';
import { ProductWriteController } from './infrastructure/http/controllers/product-write-controller';
import { HttpErrorHandler } from './infrastructure/http/middleware/http-error-handler';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product-repository';

const JSON_BODY_LIMIT = '1mb';
const REQUEST_ID_MAX_LENGTH = 128;

let requestSequence = 0;

export interface ApplicationDependencies {
  productRepository?: ProductRepository;
}

/**
 * Genera identificadores de petición sin depender de primitivas criptográficas.
 * Combina el instante de arranque de la petición con un contador monotónico.
 */
function generateRequestId(): string {
  requestSequence += 1;
  return `req-${Date.now().toString(36)}-${requestSequence.toString(36)}`;
}

function firstHeaderValue(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function resolveRequestId(incoming: string | string[] | undefined): string {
  const incomingRequestId = firstHeaderValue(incoming);

  if (incomingRequestId !== undefined && incomingRequestId.trim().length > 0) {
    return incomingRequestId.trim().slice(0, REQUEST_ID_MAX_LENGTH);
  }

  return generateRequestId();
}

const requestIdMiddleware: RequestHandler = (req, res, next): void => {
  const requestId = resolveRequestId(req.headers['x-request-id']);

  res.locals.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);
  next();
};

const healthHandler: RequestHandler = (_req, res): void => {
  res.status(200).json({ status: 'ok' });
};

const routeNotFoundHandler: RequestHandler = (req, res): void => {
  const storedRequestId: unknown = res.locals.requestId;
  const requestId =
    typeof storedRequestId === 'string' ? storedRequestId : generateRequestId();

  res.status(404).json({
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `No route matches ${req.method} ${req.path}`,
      requestId,
    },
  });
};

/**
 * Composition root: instancia los adaptadores concretos y conecta los
 * controladores, casos de uso y middleware sin filtrar Express al dominio.
 * Las piezas de catálogo y de validación de consulta se consumen directamente
 * desde sus archivos dueños.
 */
export function createApp(
  dependencies: ApplicationDependencies = {},
): Express {
  const productRepository =
    dependencies.productRepository ?? new InMemoryProductRepository();
  const payloadValidator = new ProductPayloadValidator();
  const productWriteService = new ProductWriteService(productRepository);
  const productWriteController = new ProductWriteController(
    productWriteService,
    payloadValidator,
  );
  const errorHandler = new HttpErrorHandler(new HttpErrorMapper());

  const app = express();

  app.disable('x-powered-by');
  app.use(requestIdMiddleware);
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  // La sonda de salud no consulta el repositorio ni depende del catálogo.
  app.get('/health', healthHandler);

  const router = express.Router();
  new ProductController(
    new ProductCatalog(productRepository),
    new ProductRequestValidator(),
  ).registerRoutes(router);
  productWriteController.registerWriteRoutes(router);

  app.use(router);
  app.use(routeNotFoundHandler);

  // Se delega en handle() dentro de una función de error de Express en lugar de
  // invocar middleware() al arrancar: así el proceso levanta y el manejo de
  // errores solo se ejecuta cuando realmente ocurre un fallo en una petición.
  const errorMiddleware: ErrorRequestHandler = (error, req, res, next): void => {
    errorHandler.handle(error, req, res, next);
  };
  app.use(errorMiddleware);

  return app;
}

export const createApplication = createApp;

export default createApp;