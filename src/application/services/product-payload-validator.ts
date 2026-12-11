import { ProductInput } from '../models/product-input';
import { ProductInputValidator } from '../ports/product-input-validator';
import {
  ValidationIssue,
  ValidationResult,
  invalidResult,
  validResult,
} from '../../domain/models/validation';
import { ValidationError } from './product-request-validator';

type PayloadRecord = Record<string, unknown>;

/**
 * Valida y normaliza los cuerpos de creación y reemplazo de productos.
 * Es independiente de HTTP: recibe valores desconocidos y devuelve
 * resultados de validación o atributos listos para el dominio.
 */
export class ProductPayloadValidator implements ProductInputValidator {
  /** Valida una creación; lanza ValidationError si el cuerpo es inválido. */
  validateCreateInput(payload: unknown): ProductInput {
    const validation = this.validateCreate(payload);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return this.normalizeCreate(payload);
  }

  /** Valida un reemplazo; lanza ValidationError si el cuerpo es inválido. */
  validateUpdateInput(payload: unknown): ProductInput {
    const validation = this.validateUpdate(payload);

    if (!validation.valid) {
      throw new ValidationError(validation.issues);
    }

    return this.normalizeUpdate(payload);
  }

  validateCreate(payload: unknown): ValidationResult {
    const issues = this.collectFullPayloadIssues(payload);
    return issues.length === 0 ? validResult() : invalidResult(issues);
  }

  validateUpdate(payload: unknown): ValidationResult {
    return this.validateCreate(payload);
  }

  validatePatch(payload: unknown): ValidationResult {
    const record = this.asRecord(payload);

    if (record === null) {
      return invalidResult([this.invalidBodyIssue()]);
    }

    const issues: ValidationIssue[] = [];
    const hasName = this.hasValue(record, 'name');
    const hasPrice = this.hasValue(record, 'price');
    const hasStock = this.hasValue(record, 'stock');

    if (!hasName && !hasPrice && !hasStock) {
      issues.push({
        field: 'body',
        code: 'EMPTY_PATCH',
        message: 'At least one product attribute must be provided',
      });
    }

    if (hasName) {
      this.collectNameIssues(record.name, issues, true);
    }

    if (hasPrice) {
      this.collectPriceIssues(record.price, issues, true);
    }

    if (hasStock) {
      this.collectStockIssues(record.stock, issues, true);
    }

    return issues.length === 0 ? validResult() : invalidResult(issues);
  }

  /** Alias de compatibilidad para consumidores que validan un alta genérica. */
  validate(payload: unknown): ValidationResult {
    return this.validateCreate(payload);
  }

  validateProductInput(payload: unknown): ValidationResult {
    return this.validateCreate(payload);
  }

  /**
   * Devuelve los atributos normalizados de una creación. Debe usarse tras
   * una validación exitosa; ante un cuerpo inválido conserva valores neutros.
   */
  normalizeCreate(payload: unknown): ProductInput {
    const record = this.asRecord(payload) ?? {};

    return {
      name: this.normalizeName(record.name),
      price: this.normalizeFiniteNumber(record.price),
      stock: this.normalizeInteger(record.stock),
    };
  }

  normalizeUpdate(payload: unknown): ProductInput {
    return this.normalizeCreate(payload);
  }

  /** Normaliza solo los atributos presentes, preservando la semántica parcial. */
  normalizePatch(payload: unknown): Partial<ProductInput> {
    const record = this.asRecord(payload) ?? {};
    const patch: Partial<ProductInput> = {};

    if (typeof record.name === 'string') {
      patch.name = record.name.trim();
    }

    if (typeof record.price === 'number' && Number.isFinite(record.price)) {
      patch.price = record.price;
    }

    if (typeof record.stock === 'number' && Number.isFinite(record.stock)) {
      patch.stock = record.stock;
    }

    return patch;
  }

  toProductInput(payload: unknown): ProductInput {
    return this.normalizeCreate(payload);
  }

  toProductPatchInput(payload: unknown): Partial<ProductInput> {
    return this.normalizePatch(payload);
  }

  isValidCreate(payload: unknown): boolean {
    return this.validateCreate(payload).valid;
  }

  isValidUpdate(payload: unknown): boolean {
    return this.validateUpdate(payload).valid;
  }

  private collectFullPayloadIssues(payload: unknown): ValidationIssue[] {
    const record = this.asRecord(payload);

    if (record === null) {
      return [this.invalidBodyIssue()];
    }

    const issues: ValidationIssue[] = [];
    this.collectNameIssues(record.name, issues, true);
    this.collectPriceIssues(record.price, issues, true);
    this.collectStockIssues(record.stock, issues, true);
    return issues;
  }

  private collectNameIssues(
    value: unknown,
    issues: ValidationIssue[],
    required: boolean,
  ): void {
    if (value === undefined) {
      if (required) {
        issues.push({
          field: 'name',
          code: 'REQUIRED',
          message: 'Product name is required',
        });
      }
      return;
    }

    if (typeof value !== 'string') {
      issues.push({
        field: 'name',
        code: 'INVALID_TYPE',
        message: 'Product name must be a string',
      });
      return;
    }

    if (value.trim().length === 0) {
      issues.push({
        field: 'name',
        code: 'REQUIRED',
        message: 'Product name cannot be empty',
      });
    }
  }

  private collectPriceIssues(
    value: unknown,
    issues: ValidationIssue[],
    required: boolean,
  ): void {
    if (value === undefined) {
      if (required) {
        issues.push({
          field: 'price',
          code: 'REQUIRED',
          message: 'Product price is required',
        });
      }
      return;
    }

    if (typeof value !== 'number' || !Number.isFinite(value)) {
      issues.push({
        field: 'price',
        code: 'INVALID_TYPE',
        message: 'Product price must be a finite number',
      });
      return;
    }

    if (value < 0) {
      issues.push({
        field: 'price',
        code: 'OUT_OF_RANGE',
        message: 'Product price cannot be negative',
      });
    }
  }

  private collectStockIssues(
    value: unknown,
    issues: ValidationIssue[],
    required: boolean,
  ): void {
    if (value === undefined) {
      if (required) {
        issues.push({
          field: 'stock',
          code: 'REQUIRED',
          message: 'Product stock is required',
        });
      }
      return;
    }

    if (typeof value !== 'number' || !Number.isFinite(value)) {
      issues.push({
        field: 'stock',
        code: 'INVALID_TYPE',
        message: 'Product stock must be a finite number',
      });
      return;
    }

    if (!Number.isInteger(value)) {
      issues.push({
        field: 'stock',
        code: 'INVALID_FORMAT',
        message: 'Product stock must be an integer',
      });
      return;
    }

    if (value < 0) {
      issues.push({
        field: 'stock',
        code: 'OUT_OF_RANGE',
        message: 'Product stock cannot be negative',
      });
    }
  }

  private invalidBodyIssue(): ValidationIssue {
    return {
      field: 'body',
      code: 'INVALID_TYPE',
      message: 'Request body must be a JSON object',
    };
  }

  private hasValue(record: PayloadRecord, field: string): boolean {
    return (
      Object.prototype.hasOwnProperty.call(record, field) &&
      record[field] !== undefined
    );
  }

  private asRecord(payload: unknown): PayloadRecord | null {
    if (
      payload === null ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      return null;
    }

    return payload as PayloadRecord;
  }

  private normalizeName(value: unknown): string {
    return typeof value === 'string' ? value.trim() : '';
  }

  private normalizeFiniteNumber(value: unknown): number {
    return typeof value === 'number' && Number.isFinite(value) ? value : 0;
  }

  private normalizeInteger(value: unknown): number {
    return typeof value === 'number' &&
      Number.isFinite(value) &&
      Number.isInteger(value)
      ? value
      : 0;
  }
}

export default ProductPayloadValidator;