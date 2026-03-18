interface MiddlewareNextFunction<Result = unknown> {
  (): Promise<Result>;
}

async function timingMiddleware<T>(_: any, next: MiddlewareNextFunction<T>) {
  const start = performance.now();
  await next();
  const duration = performance.now() - start;
  console.info(`Navigation took ${duration}ms`);
}

export default [timingMiddleware<unknown>];
