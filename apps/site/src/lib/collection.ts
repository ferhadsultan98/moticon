"use client";

import { useSyncExternalStore } from "react";

/**
 * The visitor's collection: icons picked in the catalog, kept in this
 * browser only, so their code can be copied together.
 */
const KEY = "moticon:collection";
const listeners = new Set<() => void>();
let names: string[] = [];
let loaded = false;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    names = Array.isArray(parsed) ? parsed.filter((n) => typeof n === "string") : [];
  } catch {
    names = [];
  }
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(names));
  } catch {
    // Private mode or blocked storage: the collection lasts for this visit only.
  }
  listeners.forEach((fn) => fn());
}

export function toggleInCollection(name: string) {
  load();
  names = names.includes(name) ? names.filter((n) => n !== name) : [...names, name];
  save();
}

export function clearCollection() {
  names = [];
  save();
}

const EMPTY: string[] = [];

export function useCollection(): string[] {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => {
      load();
      return names;
    },
    () => EMPTY
  );
}
