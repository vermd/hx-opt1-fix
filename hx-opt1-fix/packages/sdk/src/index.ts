
import type { HXActivityImpl, HXActivityMeta, HXRegister } from '@hx/runtime';

export function createActivity(meta: HXActivityMeta, impl: HXActivityImpl): HXRegister {
  if(!meta.name || !meta.version) throw new Error('meta.name and meta.version are required');
  return { meta, impl };
}

export function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
