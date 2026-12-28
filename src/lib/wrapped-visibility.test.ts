import { describe, expect, it } from "vitest";
import { WRAPPED_2026_DATA } from "@/data/wrapped-2026";
import { getWrappedStories } from "./wrapped-stories";
import {
  hasSeenWrapped,
  markWrappedSeen,
  wrappedBrowserStorage,
  wrappedSeenKey,
  type WrappedStorage,
} from "./wrapped-visibility";

function memoryStorage(): WrappedStorage {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe("visibilidad del Wrapped", () => {
  it("registra la apertura voluntaria para detener el brillo de invitación", () => {
    const storage = memoryStorage();
    expect(hasSeenWrapped(storage, "user-a")).toBe(false);
    markWrappedSeen(storage, "user-a");
    expect(hasSeenWrapped(storage, "user-a")).toBe(true);
    expect(storage.getItem(wrappedSeenKey("user-a"))).toBe("true");
    markWrappedSeen(storage, "user-a");
    expect(hasSeenWrapped(storage, "user-a")).toBe(true);
  });
  it("separa la preferencia por cuenta y por año", () => {
    const storage = memoryStorage();
    markWrappedSeen(storage, "user-a");
    expect(hasSeenWrapped(storage, "user-b")).toBe(false);
    markWrappedSeen(storage, "user-b");
    expect(hasSeenWrapped(storage, "user-b")).toBe(true);
    expect(wrappedSeenKey("user-a", 2026)).not.toBe(
      wrappedSeenKey("user-a", 2027),
    );
  });
  it("tolera storage bloqueado y renderizado sin window", () => {
    const blocked: WrappedStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(hasSeenWrapped(blocked, "user-a")).toBe(false);
    expect(() => markWrappedSeen(blocked, "user-a")).not.toThrow();
    expect(wrappedBrowserStorage()).toBeUndefined();
  });
  it("la última historia enlaza al resumen aprobado de 2026", () => {
    expect(WRAPPED_2026_DATA.firstPatient?.name).toBe("Nina");
    expect(WRAPPED_2026_DATA.newPatients).toBe(556);
    const stories = getWrappedStories(WRAPPED_2026_DATA);
    expect(stories[stories.length - 1].summaryUrl).toBe(
      "https://vetfichas.vercel.app/wrapp2026",
    );
  });
});
