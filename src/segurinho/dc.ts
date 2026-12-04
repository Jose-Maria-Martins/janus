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

/** Runs a screen's logic class and returns the values for its markup. `props` are read once, on mount. */
export function useDC(Logic: new (props?: any) => DCLogic, props: any = {}) {
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const [logic] = useState(() => {
    const created = new Logic(props);
    created.rerender = rerender;
    return created;
  });
  return logic.renderVals();
}
