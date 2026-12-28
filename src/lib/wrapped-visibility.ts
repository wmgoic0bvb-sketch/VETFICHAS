import { WRAPPED_YEAR } from "./wrapped-config";

export type WrappedStorage = Pick<Storage, "getItem" | "setItem">;

export function wrappedSeenKey(userId: string, year = WRAPPED_YEAR): string {
  return `vetfichas:wrapped:${year}:${userId}:seen`;
}

export function wrappedBrowserStorage(): WrappedStorage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function hasSeenWrapped(
  storage: WrappedStorage | undefined,
  userId: string,
): boolean {
  try {
    return storage?.getItem(wrappedSeenKey(userId)) === "true";
  } catch {
    return false;
  }
}

/** Se marca cuando el usuario abre las historias voluntariamente. */
export function markWrappedSeen(
  storage: WrappedStorage | undefined,
  userId: string,
): void {
  try {
    storage?.setItem(wrappedSeenKey(userId), "true");
  } catch {
    /* Storage bloqueado: la sesión actual sigue funcionando. */
  }
}
