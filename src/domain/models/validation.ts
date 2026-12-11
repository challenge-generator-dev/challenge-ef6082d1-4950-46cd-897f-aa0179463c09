/**
 * Representa una incidencia concreta detectada durante la validación de una
 * entrada. El campo permite que el consumidor identifique qué dato debe corregir.
 */
export interface ValidationIssue {
  field: string;
  message: string;
  code?: string;
}

/**
 * Resultado uniforme para las validaciones de dominio y de aplicación.
 * Una validación exitosa siempre contiene una colección de incidencias vacía.
 */
export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

/**
 * Construye un resultado exitoso sin compartir estado mutable entre llamadas.
 */
export function validResult(): ValidationResult {
  return {
    valid: true,
    issues: [],
  };
}

/**
 * Construye un resultado fallido y copia las incidencias para evitar que el
 * llamador pueda modificar posteriormente la colección original.
 */
export function invalidResult(
  issues: Iterable<ValidationIssue>,
): ValidationResult {
  const collectedIssues = Array.from(issues, (issue) => {
    const copy: ValidationIssue = {
      field: issue.field,
      message: issue.message,
    };

    if (issue.code !== undefined) {
      copy.code = issue.code;
    }

    return copy;
  });

  return {
    valid: false,
    issues: collectedIssues,
  };
}

/**
 * Combina varios resultados conservando el orden de sus incidencias.
 */
export function mergeValidationResults(
  ...results: ValidationResult[]
): ValidationResult {
  const issues = results.flatMap((result) => result.issues);

  if (issues.length === 0) {
    return validResult();
  }

  return invalidResult(issues);
}

/**
 * Permite consultar el estado de un resultado sin repetir la comprobación de
 * la colección en cada consumidor.
 */
export function hasValidationIssues(result: ValidationResult): boolean {
  return !result.valid || result.issues.length > 0;
}