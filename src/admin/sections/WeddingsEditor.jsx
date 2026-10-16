import { useState } from "react";
import { useContent } from "../../content/context";
import { SectionCard, SaveBar, TextField, TextArea, ReorderButtons, ConfirmDialog, EmptyState, ToastStack } from "../ui";
import { useDraft, useToasts } from '../hooks';
import MediaPicker from "../MediaPicker";

const blankWedding = () => ({
  name: "New Wedding",
  meta: "",
  description: "",
  image: "",
  imageAlt: "",
});

/**
 * Featured weddings: header copy + shared link + project list with
 * add / edit / delete / reorder.
 */
export default function WeddingsEditor({ onSaved }) {
  const { content, updateSection, addItem, removeItem, moveItem } = useContent();
  const { draft, setField, reset, dirty } = useDraft({
    eyebrow: content.weddings.eyebrow,
    title: content.weddings.title,
    lede: content.weddings.lede,
    linkLabel: content.weddings.linkLabel,
    linkHref: content.weddings.linkHref,
  });
  const { toasts, push } = useToasts();
  const [confirmId, setConfirmId] = useState(null);
  const [editingId, setEditing] = useState(null);

  const save = () => {
    updateSection("weddings", {
      eyebrow: draft.eyebrow,
      title: draft.title,
      lede: draft.lede,
      linkLabel: draft.linkLabel,
      linkHref: draft.linkHref,
    });
    onSaved("Featured weddings saved");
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
              label="Shared link label"
              value={draft.linkLabel}
              onChange={(v) => setField("linkLabel", v)}
              hint="Shown under every project (e.g. View the Celebration)."
            />
            <TextField
              label="Shared link target"
              value={draft.linkHref}
              onChange={(v) => setField("linkHref", v)}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Projects"
        description="They appear in this order on the website, alternating image and text."
        actions={
          <button
            type="button"
            className="btn btn--solid btn--sm"
            onClick={() => {
              addItem("weddings", "items", blankWedding());
              push("Project added");
            }}
          >
            Add Project
          </button>
        }
      >
        {content.weddings.items.length === 0 ? (
          <EmptyState
            title="No projects yet"
            message="Add a featured wedding to show it in this section."
          />
        ) : (
          <div className="a-list">
            {content.weddings.items.map((wedding, i) => (
              <div className="a-row" key={wedding.id}>
                <ReorderButtons
                  onUp={() => moveItem("weddings", "items", wedding.id, -1)}
                  onDown={() => moveItem("weddings", "items", wedding.id, 1)}
                  upDisabled={i === 0}
                  downDisabled={i === content.weddings.items.length - 1}
                />
                {wedding.image ? (
                  <img className="a-row__thumb" src={wedding.image} alt="" />
                ) : null}
                <div className="a-row__body">
                  <p className="a-row__title">{wedding.name}</p>
                  <p className="a-row__meta">{wedding.meta || "No location details"}</p>
                </div>
                <div className="a-row__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setEditing(wedding.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn--danger btn--sm"
                    onClick={() => setConfirmId(wedding.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <SaveBar dirty={dirty} onSave={save} onCancel={reset} />

      {editingId ? (
        <WeddingEditor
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
          title="Delete this project?"
          message={`"${content.weddings.items.find((w) => w.id === confirmId)?.name}" will be removed from the website. This cannot be undone.`}
          onConfirm={() => {
            removeItem("weddings", "items", confirmId);
            setConfirmId(null);
            push("Project deleted");
          }}
          onCancel={() => setConfirmId(null)}
        />
      ) : null}

      <ToastStack toasts={toasts} />
    </>
  );
}

/** Modal form for one featured wedding. */
function WeddingEditor({ id, onClose, onSaved }) {
  const { content, updateItem } = useContent();
  const wedding = content.weddings.items.find((w) => w.id === id);
  const { draft, setField, reset, dirty } = useDraft(wedding);

  return (
    <div className="a-modal-backdrop" role="presentation">
      <div className="a-modal a-modal--editor" role="dialog" aria-modal="true" aria-label="Edit project">
        <div className="a-editor__head">
          <h3>Edit project</h3>
          <button type="button" className="mp__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Title"
            value={draft.name}
            onChange={(v) => setField("name", v)}
          />
          <TextField
            label="Location / details line"
            value={draft.meta}
            onChange={(v) => setField("meta", v)}
            hint="Small uppercase line above the title, e.g. Seaside · Intimate · 40 Guests."
          />
          <TextArea
            label="Description"
            value={draft.description}
            onChange={(v) => setField("description", v)}
            rows={5}
          />
          <MediaPicker
            label="Main image"
            value={draft.image}
            aspect="4 / 5"
            onChange={(v) => setField("image", v)}
          />
          <TextField
            label="Image alt text"
            value={draft.imageAlt}
            onChange={(v) => setField("imageAlt", v)}
          />
        </div>
        <div className="a-editor__foot">
          <span className="a-field__hint">{dirty ? "Unsaved changes" : "All changes saved"}</span>
          <div className="a-savebar__actions">
            <button type="button" className="btn btn--ghost" onClick={reset} disabled={!dirty}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn--solid"
              disabled={!dirty}
              onClick={() => {
                const { id: _ignored, ...fields } = draft;
                updateItem("weddings", "items", id, fields);
                onSaved("Project saved");
                onClose();
              }}
            >
              Save Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
