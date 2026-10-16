import { useState } from "react";
import { useContent } from "../../content/context";
import {
  SectionCard,
  SaveBar,
  TextField,
  TextArea,
  ConfirmDialog,
  EmptyState,
  StatusBadge,
  ToastStack,
} from "../ui";
import { useDraft, useToasts } from "../hooks";
import useNow from "../../hooks/useNow";
import {
  postState,
  toDateTimeLocal,
  fromDateTimeLocal,
  formatSchedule,
} from "../../content/scheduling";
import MediaPicker from "../MediaPicker";

const blankPost = () => ({
  title: "Untitled Post",
  category: "Journal",
  tags: "",
  date: "",
  sortDate: new Date().toISOString().slice(0, 10),
  status: "draft",
  publishAt: "",
  excerpt: "",
  content: "",
  image: "",
  imageAlt: "",
});

/**
 * Journal management: full post CRUD with publish/unpublish, publication
 * date, excerpt, cover image, body content, category and tags. The public
 * Journal section lists published posts only, newest first.
 */
export default function JournalEditor({ onSaved }) {
  const { content, updateSection, updateItem, addItem, removeItem } = useContent();
  const { draft, setField, reset, dirty } = useDraft({
    eyebrow: content.journal.eyebrow,
    title: content.journal.title,
    lede: content.journal.lede,
    readMoreLabel: content.journal.readMoreLabel,
    emptyMessage: content.journal.emptyMessage,
  });
  const { toasts, push } = useToasts();
  const [confirmId, setConfirmId] = useState(null);
  const [editingId, setEditing] = useState(null);

  const now = useNow();
  const posts = content.journal.posts;
  const sorted = posts.slice().sort((a, b) => String(b.sortDate ?? "").localeCompare(String(a.sortDate ?? "")));

  const save = () => {
    updateSection("journal", {
      eyebrow: draft.eyebrow,
      title: draft.title,
      lede: draft.lede,
      readMoreLabel: draft.readMoreLabel,
      emptyMessage: draft.emptyMessage,
    });
    onSaved("Journal settings saved");
  };

  return (
    <>
      <SectionCard title="Section header">
        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField("eyebrow", v)}
          />
          <TextField
            label="Title"
            value={draft.title}
            onChange={(v) => setField("title", v)}
            hint="Wrap words in *asterisks* for the italic serif accent."
          />
          <TextArea
            label="Introduction"
            value={draft.lede}
            onChange={(v) => setField("lede", v)}
            rows={3}
          />
          <div className="a-form-grid">
            <TextField
              label="Read-more label"
              value={draft.readMoreLabel}
              onChange={(v) => setField("readMoreLabel", v)}
            />
            <TextField
              label="Empty-state message"
              value={draft.emptyMessage}
              onChange={(v) => setField("emptyMessage", v)}
              hint="Shown when no posts are published."
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Posts"
        description="Drafts stay private; published posts appear at once, scheduled posts go live at their time. Lists are newest first."
        actions={
          <button
            type="button"
            className="btn btn--solid btn--sm"
            onClick={() => {
              const id = addItem("journal", "posts", blankPost());
              push("Draft created");
              setEditing(id);
            }}
          >
            New Post
          </button>
        }
      >
        {sorted.length === 0 ? (
          <EmptyState
            title="No posts yet"
            message="Write your first journal entry — it stays a draft until you publish it."
          />
        ) : (
          <div className="a-list">
            {sorted.map((post) => {
              const state = postState(post, now);
              return (
                <div className="a-row" key={post.id}>
                  {post.image ? (
                    <img className="a-row__thumb" src={post.image} alt="" />
                  ) : null}
                  <div className="a-row__body">
                    <p className="a-row__title">{post.title}</p>
                    <p className="a-row__meta">
                      {post.category}
                      {post.date ? ` · ${post.date}` : ""}
                      {post.tags ? ` · ${post.tags}` : ""}
                    </p>
                  </div>
                  <div className="a-row__actions">
                    <StatusBadge
                      state={state}
                      time={state === "scheduled" ? formatSchedule(post.publishAt) : ""}
                    />
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() =>
                        updateItem(
                          "journal",
                          "posts",
                          post.id,
                          state === "published"
                            ? { status: "draft", publishAt: "" }
                            : { status: "published", publishAt: "" }
                        )
                      }
                    >
                      {state === "published" ? "Unpublish" : "Publish now"}
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setEditing(post.id)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn--danger btn--sm"
                      onClick={() => setConfirmId(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>

      <SaveBar dirty={dirty} onSave={save} onCancel={reset} />

      {editingId ? (
        <PostEditor
          id={editingId}
          onClose={() => setEditing(null)}
          onSaved={(msg) => {
            push(msg);
            onSaved(msg);
          }}
        />
      ) : null}

      {confirmId ? (
        <ConfirmDialog
          title="Delete this post?"
          message={`"${posts.find((p) => p.id === confirmId)?.title}" will be permanently removed. This cannot be undone.`}
          onConfirm={() => {
            removeItem("journal", "posts", confirmId);
            setConfirmId(null);
            push("Post deleted");
          }}
          onCancel={() => setConfirmId(null)}
        />
      ) : null}

      <ToastStack toasts={toasts} />
    </>
  );
}

/** Full-screen modal editor for a single journal post. */
function PostEditor({ id, onClose, onSaved }) {
  const { content, updateItem } = useContent();
  const post = content.journal.posts.find((p) => p.id === id);
  const { draft, setField, reset, dirty } = useDraft(post);

  if (!post) return null;

  const tagsValue = Array.isArray(draft.tags) ? draft.tags.join(", ") : draft.tags ?? "";
  const scheduleMissing = draft.status === "scheduled" && !draft.publishAt;

  const save = () => {
    const { id: _ignored, tags, ...fields } = draft;
    updateItem("journal", "posts", id, {
      ...fields,
      publishAt: draft.status === "scheduled" ? draft.publishAt : "",
      tags: String(tags ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .join(", "),
    });
    onSaved("Post saved");
    onClose();
  };

  return (
    <div className="a-modal-backdrop" role="presentation">
      <div className="a-modal a-modal--editor" role="dialog" aria-modal="true" aria-label="Edit post">
        <div className="a-editor__head">
          <h3>Edit post</h3>
          <div className="a-editor__head-status">
            <StatusBadge
              state={draft.status}
              time={draft.status === "scheduled" ? formatSchedule(draft.publishAt) : ""}
            />
            <button type="button" className="mp__close" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>
        </div>

        <div className="a-field">
          <span className="a-field__label">Publishing</span>
          <div className="a-segmented" role="group" aria-label="Publishing status">
            {[
              { id: "draft", label: "Draft" },
              { id: "published", label: "Publish now" },
              { id: "scheduled", label: "Schedule" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`a-segmented__btn ${draft.status === opt.id ? "is-active" : ""}`}
                aria-pressed={draft.status === opt.id}
                onClick={() => setField("status", opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {draft.status === "scheduled" ? (
            <label className="a-field a-field--sub">
              <span className="a-field__label">Publish at (your local time)</span>
              <input
                className="a-input"
                type="datetime-local"
                value={toDateTimeLocal(draft.publishAt)}
                onChange={(e) => setField("publishAt", fromDateTimeLocal(e.target.value))}
              />
              <span className="a-field__hint">
                The post appears on the website once this time passes.
              </span>
            </label>
          ) : null}
        </div>

        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Title"
            value={draft.title}
            onChange={(v) => setField("title", v)}
          />
          <div className="a-form-grid">
            <TextField
              label="Category"
              value={draft.category}
              onChange={(v) => setField("category", v)}
            />
            <TextField
              label="Display date"
              value={draft.date}
              onChange={(v) => setField("date", v)}
              hint="Free text, e.g. Spring 2026."
            />
            <label className="a-field">
              <span className="a-field__label">Sort date</span>
              <input
                className="a-input"
                type="date"
                value={draft.sortDate ?? ""}
                onChange={(e) => setField("sortDate", e.target.value)}
              />
              <span className="a-field__hint">Controls newest-first ordering.</span>
            </label>
            <TextField
              label="Tags"
              value={tagsValue}
              onChange={(v) => setField("tags", v)}
              hint="Comma separated."
            />
          </div>
          <TextArea
            label="Excerpt"
            value={draft.excerpt}
            onChange={(v) => setField("excerpt", v)}
            rows={3}
            hint="Shown on the public journal card."
          />
          <MediaPicker
            label="Cover image"
            value={draft.image}
            aspect="10 / 7"
            onChange={(v) => setField("image", v)}
          />
          <TextField
            label="Cover image alt text"
            value={draft.imageAlt}
            onChange={(v) => setField("imageAlt", v)}
          />
          <TextArea
            label="Article content"
            value={draft.content}
            onChange={(v) => setField("content", v)}
            rows={12}
            hint="Separate paragraphs with a blank line."
          />
        </div>

        <div className="a-editor__foot">
          <span className="a-field__hint">
            {scheduleMissing
              ? "Choose a publish date and time."
              : dirty
                ? "Unsaved changes"
                : "All changes saved"}
          </span>
          <div className="a-savebar__actions">
            <button type="button" className="btn btn--ghost" onClick={reset} disabled={!dirty}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn--solid"
              disabled={!dirty || scheduleMissing}
              onClick={save}
            >
              Save Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
