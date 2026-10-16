/**
 * Post publishing schedule helpers.
 *
 * A post is live on the public site when:
 *   - status "published"                       → always live
 *   - status "scheduled" and publishAt <= now  → live once its time passes
 *   - status "scheduled" and publishAt > now   → not yet ("Scheduled")
 *   - status "draft"                           → never live
 *
 * `publishAt` is stored as a UTC ISO string; the admin edits it as local time.
 */

export const BADGE_LABELS = {
  draft: "Draft",
  scheduled: "Scheduled",
  published: "Published",
};

/** The effective state of a post at `now` (time-resolved). */
export function postState(post, now = Date.now()) {
  const status = post?.status;
  if (status === "published") return "published";
  if (status === "scheduled") {
    const at = Date.parse(post.publishAt || "");
    return Number.isFinite(at) && at <= now ? "published" : "scheduled";
  }
  return "draft";
}

/** Whether a post should currently appear on the public site. */
export function isPostLive(post, now = Date.now()) {
  return postState(post, now) === "published";
}

/** UTC ISO string → value for <input type="datetime-local"> (local time). */
export function toDateTimeLocal(iso) {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` +
    `T${pad(d.getHours())}:${pad(d.getMinutes())}`
  );
}

/** <input type="datetime-local"> value (local time) → UTC ISO string. */
export function fromDateTimeLocal(value) {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString();
}

/** Short, human label for a scheduled instant, e.g. "Oct 20, 09:30". */
export function formatSchedule(iso) {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
