
import { HXActivityImpl, HXRegister, HXContentRef, HXContext } from './types';

type Listener = (payload: unknown) => void;

class EventBus {
  private map = new Map<string, Set<Listener>>();
  on(evt: string, fn: Listener) {
    if(!this.map.has(evt)) this.map.set(evt, new Set());
    this.map.get(evt)!.add(fn);
    return () => this.map.get(evt)!.delete(fn);
  }
  emit(evt: string, payload?: unknown) {
    this.map.get(evt)?.forEach(fn => fn(payload));
  }
}

export class CoreRuntime {
  private registry = new Map<string, HXActivityImpl>();
  private bus = new EventBus();
  private current?: { impl: HXActivityImpl; root: HTMLElement };

  register({ meta, impl }: HXRegister) {
    const key = `${meta.name}@${meta.version}`;
    this.registry.set(key, impl);
    return key;
  }

  mount(root: HTMLElement, content: HXContentRef) {
    this.unmount();
    const impl = this.registry.get(content.type);
    if (!impl) throw new Error(`Activity not registered: ${content.type}`);
    const ctx: HXContext = {
      emit: (e,p) => this.bus.emit(e,p),
      on: (e,fn) => this.bus.on(e,fn),
      t: (k,f) => f ?? k,
      xapi: (stmt) => console.debug('xAPI', stmt)
    };
    impl.render(root, content.data, ctx);
    this.current = { impl, root };
  }

  unmount() {
    if (this.current?.impl?.dispose) this.current.impl.dispose();
    if (this.current?.root) this.current.root.innerHTML = '';
    this.current = undefined;
  }
}

export * from './types';
