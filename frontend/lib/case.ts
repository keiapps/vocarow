/* eslint-disable @typescript-eslint/no-explicit-any */
// src/lib/case.ts
import camelcaseKeys from 'camelcase-keys';
import snakecaseKeys from 'snakecase-keys';

export const toCamel = <T>(data: unknown): T => camelcaseKeys(data as any, { deep: true });

export const toSnake = <T>(data: unknown): T => snakecaseKeys(data as any, { deep: true });
