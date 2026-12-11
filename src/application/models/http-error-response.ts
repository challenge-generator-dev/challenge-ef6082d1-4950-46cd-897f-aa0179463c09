import { ValidationIssue } from '../../domain/models/validation';

export type HttpErrorIssue = ValidationIssue;

/**
 * Cuerpo interno del error HTTP. La causa, la traza y los objetos de dominio
 * nunca forman parte de este contrato.
 */
export interface HttpErrorBody {
  code: string;
  message: string;
  requestId: string;
  issues?: ValidationIssue[];
}

export type HttpErrorDetail = HttpErrorBody;

/**
 * Sobre uniforme utilizado por todos los endpoints para comunicar errores.
 */
export interface HttpErrorResponse {
  error: HttpErrorBody;
}

export interface HttpErrorResponseInput {
  code: string;
  message: string;
  requestId: string;
  issues?: Iterable<ValidationIssue>;
}

/**
 * Reduce una incidencia a los campos públicos admitidos, evitando filtrar
 * propiedades adicionales que pudiera haber agregado una capa interna.
 */
function toPublicIssue(issue: ValidationIssue): ValidationIssue {
  const publicIssue: ValidationIssue = {
    field: issue.field,
    message: issue.message,
  };

  if (issue.code !== undefined) {
    publicIssue.code = issue.code;
  }

  return publicIssue;
}

/**
 * Construye la respuesta y omite la propiedad issues cuando no existen
 * incidencias, manteniendo estable el contrato para los consumidores.
 */
export function createHttpErrorResponse(
  input: HttpErrorResponseInput,
): HttpErrorResponse {
  const body: HttpErrorBody = {
    code: input.code,
    message: input.message,
    requestId: input.requestId,
  };

  if (input.issues !== undefined) {
    const publicIssues = Array.from(input.issues, toPublicIssue);

    if (publicIssues.length > 0) {
      body.issues = publicIssues;
    }
  }

  return {
    error: body,
  };
}

export const buildHttpErrorResponse = createHttpErrorResponse;