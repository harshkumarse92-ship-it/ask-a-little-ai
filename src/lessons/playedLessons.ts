"use client";

import { useSyncExternalStore } from "react";
import type { LessonSlug } from "./lessons";

const STORAGE_KEY = "ask-a-little-ai:played";

// Some browsers block storage. Lessons still work, they just aren't remembered.
const readPlayed = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch (error) {
    console.warn("Can’t read which lessons were played.", error);
    return "";
  }
};

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

const getServerSnapshot = () => "";

/** Remembers a finished lesson, in this browser only. */
export const markPlayed = (slug: LessonSlug) => {
  const played = readPlayed().split(",").filter(Boolean);
  if (played.includes(slug)) return;
  try {
    localStorage.setItem(STORAGE_KEY, [...played, slug].join(","));
  } catch (error) {
    console.warn("Can’t remember that this lesson was played.", error);
  }
};

export const usePlayedLessons = () =>
  useSyncExternalStore(subscribe, readPlayed, getServerSnapshot).split(",");
