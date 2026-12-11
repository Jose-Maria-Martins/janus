import { useReducer, useState } from 'react';

/**
 * Screen logic as the mockups wrote it: a class with `state`, `setState()` and
 * `renderVals()`, which returns every value the screen's markup shows.
 * Keeping it as written means a change in the mockup can be copied over as is.
 */
export class DCLogic {
  props: any;
  state: any = {};
  rerender: () => void = () => {};

  constructor(props?: any) {
    this.props = props ?? {};
  }

  setState(patch: any) {
    this.state = { ...this.state, ...patch };
    this.rerender();
  }

  renderVals(): any {
    return {};
  }
}

/** Screens whose state outlives the screen, by a shared key (so phone and desktop share it too). */
const kept = new Map<Function, string>();
const saved = new Map<string, any>();

/** Keep a screen's state when you leave it and come back, until the page reloads. */
export function keepState(Logic: Function, key: string) {
  kept.set(Logic, key);
}

/** Runs a screen's logic class and returns the values for its markup. `props` are read once, on mount. */
export function useDC(Logic: new (props?: any) => DCLogic, props: any = {}) {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const [logic] = useState(() => {
    const created = new Logic(props);
    const key = kept.get(Logic);
    if (key) {
      if (saved.has(key)) created.state = saved.get(key);
      const set = created.setState.bind(created);
      created.setState = (patch: any) => {
        set(patch);
        saved.set(key, created.state);
      };
    }
    created.rerender = rerender;
    return created;
  });
  return logic.renderVals();
}
