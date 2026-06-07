// Minimal in-memory event bus so the Copilot can trigger actions
// inside deeply-rendered views (e.g. open the upload modal) without prop drilling.
type Handler = (payload?: unknown) => void;

const channels = new Map<string, Set<Handler>>();

export function on(event: string, handler: Handler): () => void {
  if (!channels.has(event)) channels.set(event, new Set());
  channels.get(event)!.add(handler);
  return () => channels.get(event)?.delete(handler);
}

export function emit(event: string, payload?: unknown): void {
  channels.get(event)?.forEach((h) => h(payload));
}
