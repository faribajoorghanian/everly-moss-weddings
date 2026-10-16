import { createContext, useContext } from "react";

export const ContentContext = createContext(null);

/** Read the shared site content from any component. */
export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside <ContentProvider>");
  return ctx;
}
