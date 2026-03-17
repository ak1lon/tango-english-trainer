import { es } from './es.js';

export type UiKey = keyof typeof es;

export function t(key: UiKey): (typeof es)[UiKey] {
  return es[key];
}
