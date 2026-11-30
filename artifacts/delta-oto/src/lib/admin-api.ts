import { mediaApi } from "./media";

export class MediaRequestError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${mediaApi}/admin${path}`, { ...init, credentials: "same-origin" });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new MediaRequestError(data?.error ?? "İşlem tamamlanamadı.", response.status);
  }
  return response.status === 204 ? undefined as T : response.json();
}

export function json(method: string, body: unknown): RequestInit {
  return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
}
