import { useCallback, useMemo, useState } from "react";
import { defaultContent } from "./defaultContent";
import { ContentContext } from "./context";
import * as storage from "./persistence";

/**
 * Central content layer.
 *
 * - Public components read content through useContent() (context.js).
 * - The admin panel mutates it through the helpers below; every mutation is
 *   persisted immediately via the storage adapter, so admin edits and the
 *   public site share one live source of truth.
 */

const makeId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => storage.load() ?? defaultContent);

  const commit = useCallback((updater) => {
    setContent((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      const result = storage.save(next);
      // On storage failure the UI still updates for this session; the admin
      // sees a persistent warning banner (see useContent().storageWarning).
      return result.ok ? next : { ...next, __storageError: true };
    });
  }, []);

  /** Patch one top-level section (e.g. hero, footer). */
  const updateSection = useCallback(
    (section, patch) => {
      commit((prev) => ({
        ...prev,
        [section]: { ...prev[section], ...patch },
        __storageError: false,
      }));
    },
    [commit]
  );

  /** Patch top-level scalar/array fields that are not section objects (e.g. nav). */
  const updateRoot = useCallback(
    (patch) => {
      commit((prev) => ({ ...prev, ...patch, __storageError: false }));
    },
    [commit]
  );

  /** Replace an item in a list field (e.g. services.items) by id. */
  const updateItem = useCallback(
    (section, listField, id, patch) => {
      commit((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [listField]: prev[section][listField].map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        },
        __storageError: false,
      }));
    },
    [commit]
  );

  /** Append an item to a list field; returns the new item's id. */
  const addItem = useCallback(
    (section, listField, item) => {
      const id = item.id ?? makeId(listField.slice(0, 4));
      commit((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [listField]: [...prev[section][listField], { ...item, id }],
        },
        __storageError: false,
      }));
      return id;
    },
    [commit]
  );

  /** Remove an item from a list field by id. */
  const removeItem = useCallback(
    (section, listField, id) => {
      commit((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [listField]: prev[section][listField].filter((item) => item.id !== id),
        },
        __storageError: false,
      }));
    },
    [commit]
  );

  /** Move an item within a list field by offset (-1 up, +1 down). */
  const moveItem = useCallback(
    (section, listField, id, offset) => {
      commit((prev) => {
        const list = [...prev[section][listField]];
        const index = list.findIndex((item) => item.id === id);
        const target = index + offset;
        if (index < 0 || target < 0 || target >= list.length) return prev;
        [list[index], list[target]] = [list[target], list[index]];
        return {
          ...prev,
          [section]: { ...prev[section], [listField]: list },
          __storageError: false,
        };
      });
    },
    [commit]
  );

  /** Discard all edits and return to the shipped defaults. */
  const resetToDefaults = useCallback(() => {
    storage.clear();
    setContent(defaultContent);
  }, []);

  /** Round-trip helpers for backup/transfer of content. */
  const exportJson = useCallback(
    () => JSON.stringify(content, null, 2),
    [content]
  );

  const importJson = useCallback(
    (json) => {
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== "object" || typeof parsed.version !== "number") {
        throw new Error("This file does not look like an Everly & Moss content export.");
      }
      commit(parsed);
    },
    [commit]
  );

  const value = useMemo(
    () => ({
      content,
      updateSection,
      updateRoot,
      updateItem,
      addItem,
      removeItem,
      moveItem,
      resetToDefaults,
      exportJson,
      importJson,
      storageWarning: Boolean(content.__storageError),
    }),
    [
      content,
      updateSection,
      updateRoot,
      updateItem,
      addItem,
      removeItem,
      moveItem,
      resetToDefaults,
      exportJson,
      importJson,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
