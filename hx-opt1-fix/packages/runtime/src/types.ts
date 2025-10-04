
export type HXActivityMeta = { name: string; version: string; capabilities?: string[]; };
export type HXActivityImpl = {
  render(root: HTMLElement, data: unknown, ctx: HXContext): void;
  dispose?(): void;
  getScore?(): number | null;
};
export type HXRegister = { meta: HXActivityMeta; impl: HXActivityImpl; };
export type HXContext = {
  emit: (event: string, payload?: unknown) => void;
  on: (event: string, fn: (payload: unknown) => void) => () => void;
  t: (key: string, fallback?: string) => string;
  xapi: (statement: unknown) => void;
};
export type HXContentRef = { type: string; data: unknown; };
