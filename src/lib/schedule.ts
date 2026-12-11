"use client";

import { useGSAP } from "@gsap/react";

/**
 * Idle-time task queue. Below-the-fold animation setup (SplitText, measuring,
 * ScrollTrigger creation) is expensive; doing it all during hydration creates
 * one long main-thread task. Queued tasks run in DOM order, one small slice at
 * a time, after the browser has painted the hero.
 */
type Task = () => void;
type Deadline = { timeRemaining: () => number; didTimeout: boolean };

const queue: Task[] = [];
let scheduled = false;

const requestIdle = (cb: (d: Deadline) => void) => {
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    window.requestIdleCallback(cb, { timeout: 250 });
  } else {
    setTimeout(() => cb({ timeRemaining: () => 8, didTimeout: true }), 16);
  }
};

function flush(deadline: Deadline) {
  do {
    const task = queue.shift();
    task?.();
  } while (queue.length && !deadline.didTimeout && deadline.timeRemaining() > 6);
  if (queue.length) requestIdle(flush);
  else scheduled = false;
}

export function scheduleIdle(task: Task) {
  queue.push(task);
  if (!scheduled) {
    scheduled = true;
    requestIdle(flush);
  }
  return () => {
    const i = queue.indexOf(task);
    if (i > -1) queue.splice(i, 1);
  };
}

/**
 * Like useGSAP, but the setup runs in idle time. Everything created inside is
 * still recorded in the component's GSAP context and reverted on unmount.
 */
export function useDeferredGSAP(
  setup: () => void | (() => void),
  config: Parameters<typeof useGSAP>[1] = {},
  /** Run during hydration instead (for above-the-fold content). */
  immediate = false
) {
  useGSAP((context) => {
    if (!context) return;
    if (immediate) return setup();
    const cancel = scheduleIdle(() => {
      context.add(setup);
    });
    return cancel;
  }, config);
}
