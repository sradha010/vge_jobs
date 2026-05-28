type ErrorHandler = (error: Error, context?: Record<string, unknown>) => void;

const handlers: ErrorHandler[] = [];
let lastCapturedError: Error | undefined;

export function onError(handler: ErrorHandler): () => void {
  handlers.push(handler);
  return () => {
    const index = handlers.indexOf(handler);
    if (index > -1) handlers.splice(index, 1);
  };
}

export function captureError(
  error: Error,
  context?: Record<string, unknown>
): void {
  lastCapturedError = error;
  try {
    if ((import.meta as any)?.env?.DEV) {
      console.error("[error]", error, context);
    }
  } catch {}
  handlers.forEach((handler) => handler(error, context));
}

export function consumeLastCapturedError(): Error | undefined {
  const e = lastCapturedError;
  lastCapturedError = undefined;
  return e;
}