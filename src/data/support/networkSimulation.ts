// Level 1 of the data layer: the repository is async behind its interface, with
// a short simulated latency so the UI exercises real loading states. Swapping in
// an HTTP implementation (level 2) needs no change above this layer.
const LATENCY_MS = 600;

export function simulateNetwork<T>(produce: () => T): Promise<T> {
  return new Promise(resolve => {
    setTimeout(() => resolve(produce()), LATENCY_MS);
  });
}
