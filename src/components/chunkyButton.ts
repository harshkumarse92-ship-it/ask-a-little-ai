const base =
  "inline-flex min-h-14 w-full cursor-pointer items-center justify-center rounded-2xl border-b-4 px-6 py-3 text-center text-body font-bold transition active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink motion-reduce:transition-none sm:w-auto sm:px-10";

/** The one main thing to do on a screen. */
export const chunkyButton = `${base} border-action-edge bg-action text-on-action hover:brightness-110 active:border-b-2`;

/** A second, less important choice next to the main button. */
export const quietButton = `${base} border-2 border-control bg-surface text-ink hover:bg-line`;
