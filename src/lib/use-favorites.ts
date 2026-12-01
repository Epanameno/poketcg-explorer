"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "poketcg-explorer:favorites";
const EMPTY_FAVORITES: string[] = [];

let favoriteSnapshot = EMPTY_FAVORITES;
let isStoreReady = false;
const listeners = new Set<() => void>();

function readSavedFavorites() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return EMPTY_FAVORITES;

    const parsed: unknown = JSON.parse(saved);
    if (
      Array.isArray(parsed) &&
      parsed.every((id): id is string => typeof id === "string")
    ) {
      return parsed;
    }

    return EMPTY_FAVORITES;
  } catch {
    return EMPTY_FAVORITES;
  }
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  favoriteSnapshot = readSavedFavorites();
  isStoreReady = true;
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (!isStoreReady && typeof window !== "undefined") {
    favoriteSnapshot = readSavedFavorites();
    isStoreReady = true;
    listener();
  }

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageChange);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function getSnapshot() {
  return favoriteSnapshot;
}

function getReadySnapshot() {
  return isStoreReady;
}

function getServerSnapshot() {
  return EMPTY_FAVORITES;
}

function getServerReadySnapshot() {
  return false;
}

export function useFavorites() {
  const favoriteIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const isReady = useSyncExternalStore(
    subscribe,
    getReadySnapshot,
    getServerReadySnapshot,
  );

  const toggleFavorite = useCallback((id: string) => {
    if (typeof window === "undefined") return;
    const next = favoriteSnapshot.includes(id)
      ? favoriteSnapshot.filter((favoriteId) => favoriteId !== id)
      : [...favoriteSnapshot, id];

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    favoriteSnapshot = next;
    isStoreReady = true;
    notifyListeners();
  }, []);

  return { favoriteIds, isReady, toggleFavorite };
}
