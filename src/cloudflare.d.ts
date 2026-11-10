// Workers' HTMLRewriter Element merges with the browser DOM Element. Preserve
// the DOM overloads for client scripts alongside the generated Workers types.
interface Element {
  append(...nodes: (Node | string)[]): void;
  before(...nodes: (Node | string)[]): void;
}
