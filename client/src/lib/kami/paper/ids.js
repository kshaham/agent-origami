export function createIdCounter(start = 1) {
  let next = start;
  return () => next++;
}
