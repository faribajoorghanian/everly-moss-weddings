import { useEffect, useState } from "react";

/**
 * Returns the current timestamp, refreshed on an interval, so time-based UI
 * (e.g. scheduled posts becoming live) updates without a page reload.
 */
export default function useNow(intervalMs = 60000) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
}
