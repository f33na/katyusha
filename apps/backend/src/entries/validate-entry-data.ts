import { BadRequestException } from '@nestjs/common';
import type { FieldDef } from '@katyusha/model';

const isEmpty = (value: unknown): boolean =>
  value === undefined || value === null || value === '';

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Проверяет один скаляр на соответствие типу поля. Возвращает текст ошибки или null. */
function checkType(field: FieldDef, value: unknown, key: string): string | null {
  switch (field.type) {
    case 'number':
      return typeof value === 'number' ? null : `${key}: ожидается число`;
    case 'boolean':
      return typeof value === 'boolean' ? null : `${key}: ожидается boolean`;
    case 'select':
      return field.options && !field.options.includes(value as string)
        ? `${key}: значение вне options`
        : null;
    case 'group':
      // объекты-группы валидируются отдельно через checkField
      return null;
    case 'text':
    case 'richtext':
    case 'date':
    case 'image':
    case 'reference':
      return typeof value === 'string' ? null : `${key}: ожидается строка`;
    default:
      return null;
  }
}

/** Проверяет одно значение элемента (скаляр или группа) под путём key. */
function checkItem(field: FieldDef, value: unknown, key: string): string[] {
  if (field.type === 'group') {
    if (!isPlainObject(value)) return [`${key}: ожидается объект`];
    return collectErrors(value, field.fields ?? [], `${key}.`);
  }
  const err = checkType(field, value, key);
  return err ? [err] : [];
}

/** Собирает ошибки одного поля (с учётом multiple) под префиксом. */
function checkField(field: FieldDef, value: unknown, prefix: string): string[] {
  const key = `${prefix}${field.key}`;

  if (isEmpty(value)) {
    return field.required ? [`${key}: обязательное поле`] : [];
  }

  if (field.multiple) {
    if (!Array.isArray(value)) return [`${key}: ожидается массив`];
    return value.flatMap((item, i) => checkItem(field, item, `${key}[${i}]`));
  }

  return checkItem(field, value, key);
}

/** Рекурсивно собирает ошибки объекта data по списку полей. */
function collectErrors(
  data: Record<string, unknown>,
  fields: FieldDef[],
  prefix: string,
): string[] {
  return fields.flatMap((field) => checkField(field, data[field.key], prefix));
}

/**
 * Валидирует data записи против схемы коллекции: required-поля, типы,
 * вложенные группы (type: "group") и массивы (multiple).
 * Бросает BadRequestException со списком проблем.
 */
export function validateEntryData(
  data: Record<string, unknown>,
  fields: FieldDef[],
): void {
  const errors = collectErrors(data, fields, '');

  if (errors.length) {
    throw new BadRequestException({ message: errors, error: 'ValidationError' });
  }
}
