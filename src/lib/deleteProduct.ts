export interface DeleteProductRequest {
  id: number;
  title: string;
  category?: string;
  imageUrl?: string | null;
}

const EVENT_NAME = 'holostore:delete-product';

export function requestDeleteProduct(payload: DeleteProductRequest): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<DeleteProductRequest>(EVENT_NAME, { detail: payload }));
}

export function subscribeDeleteRequests(
  handler: (payload: DeleteProductRequest) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: Event) => handler((e as CustomEvent<DeleteProductRequest>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
