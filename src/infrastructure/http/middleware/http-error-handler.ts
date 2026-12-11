// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { ErrorResponder } from '../../../application/ports/error-responder';

interface HttpResponsePlan {
  statusCode: number;
  body: unknown;
}

/**
 * Adaptador HTTP del manejo centralizado de errores. La traducción del error
 * permanece en aplicación; este middleware solo coordina la respuesta Express.
 */
export class HttpErrorHandler {
  constructor(private readonly errorResponder: ErrorResponder) {}

  middleware(): any {
    throw new Error('TODO(reto): middleware');
  }

  handle(error: unknown, req: Request, res: Response, next: NextFunction): void {
    throw new Error('TODO(reto): handle');
  }

  private invokeResponder(error: unknown, requestId: string): unknown {
    throw new Error('TODO(reto): invokeResponder');
  }

  private toHttpResponsePlan(mappedError: unknown): HttpResponsePlan {
    throw new Error('TODO(reto): toHttpResponsePlan');
  }

  private resolveRequestId(req: Request, res: Response): string {
    throw new Error('TODO(reto): resolveRequestId');
  }

  private asNonEmptyString(value: unknown): string | undefined {
    throw new Error('TODO(reto): asNonEmptyString');
  }

  private firstFiniteNumber(...values: unknown[]): number | undefined {
    throw new Error('TODO(reto): firstFiniteNumber');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}