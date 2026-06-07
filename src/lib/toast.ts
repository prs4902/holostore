export type ToastType = 'success' | 'error';

export interface ToastPayload {
  id: string;
  type: ToastType;
  message: string;
}

const EVENT_NAME = 'holostore:toast';

function emit(type: ToastType, message: string): void {
  if (typeof window === 'undefined') return;
  const payload: ToastPayload = {
    id: crypto.randomUUID(),
    type,
    message,
  };
  window.dispatchEvent(new CustomEvent<ToastPayload>(EVENT_NAME, { detail: payload }));
}

export const toast = {
  success: (message: string) => emit('success', message),
  error: (message: string) => emit('error', message),
};

export function subscribeToasts(handler: (payload: ToastPayload) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: Event) => handler((e as CustomEvent<ToastPayload>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
