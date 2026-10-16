import { useState } from "react";

/** Immutably set a dot-separated path ("hero.primaryCta.label") on an object. */
export function setIn(obj, path, value) {
  const keys = path.split(".");
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  let cursor = clone;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    cursor[key] = Array.isArray(cursor[key]) ? [...cursor[key]] : { ...cursor[key] };
    cursor = cursor[key];
  }
  cursor[keys[keys.length - 1]] = value;
  return clone;
}

/**
 * Form draft helper: tracks edits + dirty state against the upstream source.
 * Re-baselines by value when the source changes externally (e.g. after an
 * admin list operation), while edits made here are preserved.
 */
export function useDraft(source) {
  const sourceStr = JSON.stringify(source);
  const [state, setState] = useState(() => ({ baselineStr: sourceStr, draft: source }));

  if (state.baselineStr !== sourceStr) {
    setState({ baselineStr: sourceStr, draft: JSON.parse(sourceStr) });
  }

  const setField = (path, value) =>
    setState((s) => ({ ...s, draft: setIn(s.draft, path, value) }));

  const reset = () =>
    setState((s) => ({ ...s, draft: JSON.parse(s.baselineStr) }));

  const dirty = JSON.stringify(state.draft) !== state.baselineStr;

  return { draft: state.draft, setField, reset, dirty };
}

/** Toast queue for save/delete feedback. */
let toastId = 0;

export function useToasts() {
  const [toasts, setToasts] = useState([]);

  const push = (message, tone = "success") => {
    const id = ++toastId;
    setToasts((list) => [...list, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
    }, 3400);
  };

  return { toasts, push };
}
