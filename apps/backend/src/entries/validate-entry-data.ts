import { BadRequestException } from '@nestjs/common';
import type { FieldDef } from '@katyusha/model';

const isEmpty = (value: unknown): boolean =>
  value === undefined || value === null || value === '';

/** Проверяет один скаляр на соответствие типу поля. Возвращает текст ошибки или null. */
function checkType(field: FieldDef, value: unknown): string | null {
  switch (field.type) {
    case 'number':
      return typeof value === 'number' ? null : `${field.key}: ожидается число`;
    case 'boolean':
      return typeof value === 'boolean'
        ? null
        : `${field.key}: ожидается boolean`;
    case 'select':
      return field.options && !field.options.includes(value as string)
        ? `${field.key}: значение вне options`
        : null;
    case 'text':
    case 'richtext':
    case 'date':
    case 'image':
    case 'reference':
      return typeof value === 'string'
        ? null
        : `${field.key}: ожидается строка`;
    default:
      return null;
  }
}

/**
 * Валидирует data записи против схемы коллекции: required-поля и типы.
 * Бросает BadRequestException со списком проблем.
 */
export function validateEntryData(
  data: Record<string, unknown>,
  fields: FieldDef[],
): void {
  const errors: string[] = [];

  for (const field of fields) {
    const value = data[field.key];

    if (isEmpty(value)) {
      if (field.required) errors.push(`${field.key}: обязательное поле`);
      continue;
    }

    if (field.multiple) {
      if (!Array.isArray(value)) {
        errors.push(`${field.key}: ожидается массив`);
        continue;
      }
      for (const item of value) {
        const err = checkType(field, item);
        if (err) errors.push(err);
      }
    } else {
      const err = checkType(field, value);
      if (err) errors.push(err);
    }
  }

  if (errors.length) {
    throw new BadRequestException({ message: errors, error: 'ValidationError' });
  }
}
