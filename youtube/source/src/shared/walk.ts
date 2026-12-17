/**
 * Depth-first search over a decoded message for every object that owns `key`.
 * YouTube nests the same renderer at many depths, so handlers search by field name
 * instead of hard-coding paths. Stops as soon as `visit` returns true.
 */
export function findObjectsWithKey<T = any>(root: unknown, key: string, visit: (node: T) => boolean | void): void {
  const stack: any[] = root != null && typeof root === "object" ? [root] : [];

  while (stack.length) {
    const node = stack.pop();
    for (const nodeKey of Object.keys(node)) {
      if (nodeKey === key && visit(node)) return;

      const child = node[nodeKey];
      if (child != null && typeof child === "object") stack.push(child);
    }
  }
}
