export function readFileSync() {
  throw new Error('node:fs is not available in the browser');
}

export class Worker {
  constructor() {
    throw new Error('node:worker_threads is not available in the browser');
  }
}
