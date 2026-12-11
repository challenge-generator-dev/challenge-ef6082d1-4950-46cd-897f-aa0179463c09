import { HttpErrorResponse } from '../models/http-error-response';

/**
 * Representación neutral de una respuesta de error. La capa de
 * infraestructura decide cómo traducirla al mecanismo de transporte.
 */
export interface ErrorResponse {
  readonly statusCode: number;
  readonly body: HttpErrorResponse;
}

/**
 * Puerto de aplicación para convertir cualquier fallo en una respuesta
 * pública y normalizada, sin exponer detalles internos ni acoplarse a HTTP.
 */
export interface ErrorResponder {
  map(error: unknown, requestId: string): ErrorResponse;
}

/**
 * Alias explícito para los consumidores que nombran el contrato como puerto.
 */
export type ErrorResponderPort = ErrorResponder;