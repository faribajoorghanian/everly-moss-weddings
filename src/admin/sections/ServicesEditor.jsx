import { useState } from "react";
import { useContent } from "../../content/context";
import { SectionCard, SaveBar, TextField, TextArea, ReorderButtons, ConfirmDialog, EmptyState, ToastStack } from "../ui";
import { useDraft, useToasts } from '../hooks';
import MediaPicker from "../MediaPicker";

const blankService = () => ({
  title: "New Service",
  summary: "",
  detail: "",
  image: "",
  linkLabel: "",
  linkHref: "",
});

/**
 * Services: header copy + list with add / edit / delete / reorder.
 * Add, delete and reorder apply immediately; text edits are staged
 * behind the Save bar.
 */
export default function ServicesEditor({ onSaved }) {
  const { content, updateSection, addItem, removeItem, moveItem } = useContent();
  const { draft, setField, reset, dirty } = useDraft({
    eyebrow: content.services.eyebrow,
    title: content.services.title,
    lede: content.services.lede,
    bannerImage: content.services.bannerImage,
    bannerAlt: content.services.bannerAlt,
  });
  const { toasts, push } = useToasts();
  const [confirmId, setConfirmId] = useState(null);
  const [editingId, setEditing] = useState(null);

  const save = () => {
    updateSection("services", {
      eyebrow: draft.eyebrow,
      title: draft.title,
      lede: draft.lede,
      bannerImage: draft.bannerImage,
      bannerAlt: draft.bannerAlt,
    });
    onSaved("Services saved");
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
        </div>
      </SectionCard>

      <SectionCard
        title="Services"
        description="Structure changes (add, delete, reorder) apply immediately; text edits inside each service are saved with the bar below."
        actions={
          <button
            type="button"
            className="btn btn--solid btn--sm"
            onClick={() => {
              addItem("services", "items", blankService());
              push("Service added");
            }}
          >
            Add Service
          </button>
        }
      >
        {content.services.items.length === 0 ? (
          <EmptyState
            title="No services yet"
            message="Add your first service to show it on the website."
          />
        ) : (
          <div className="a-list">
            {content.services.items.map((service, i) => (
              <div className="a-row" key={service.id}>
                <ReorderButtons
                  onUp={() => moveItem("services", "items", service.id, -1)}
                  onDown={() => moveItem("services", "items", service.id, 1)}
                  upDisabled={i === 0}
                  downDisabled={i === content.services.items.length - 1}
                />
                <div className="a-row__body">
                  <p className="a-row__title">{service.title}</p>
                  <p className="a-row__meta">{service.summary}</p>
                </div>
                <div className="a-row__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setEditing(service.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn--danger btn--sm"
                    onClick={() => setConfirmId(service.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard title="Wide banner image">
        <MediaPicker
          label="Image"
          value={draft.bannerImage}
          aspect="21 / 9"
          onChange={(v) => setField("bannerImage", v)}
        />
        <TextField
          label="Banner alt text"
          value={draft.bannerAlt}
          onChange={(v) => setField("bannerAlt", v)}
        />
      </SectionCard>

      <SaveBar dirty={dirty} onSave={save} onCancel={reset} />

      {editingId ? (
        <ServiceEditor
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
          title="Delete this service?"
          message={`"${content.services.items.find((s) => s.id === confirmId)?.title}" will be removed from the website. This cannot be undone.`}
          onConfirm={() => {
            removeItem("services", "items", confirmId);
            setConfirmId(null);
            push("Service deleted");
          }}
          onCancel={() => setConfirmId(null)}
        />
      ) : null}

      <ToastStack toasts={toasts} />
    </>
  );
}

/** Modal form for one service's text fields. */
function ServiceEditor({ id, onClose, onSaved }) {
  const { content, updateItem } = useContent();
  const service = content.services.items.find((s) => s.id === id);
  const { draft, setField, reset, dirty } = useDraft(service);

  return (
    <div className="a-modal-backdrop" role="presentation">
      <div className="a-modal a-modal--editor" role="dialog" aria-modal="true" aria-label="Edit service">
        <div className="a-editor__head">
          <h3>Edit service</h3>
          <button type="button" className="mp__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Title"
            value={draft.title}
            onChange={(v) => setField("title", v)}
          />
          <TextArea
            label="Short description"
            value={draft.summary}
            onChange={(v) => setField("summary", v)}
            rows={2}
          />
          <TextArea
            label="Longer description"
            value={draft.detail}
            onChange={(v) => setField("detail", v)}
            rows={4}
            hint="Optional — leave empty to hide."
          />
          <div className="a-form-grid">
            <TextField
              label="Link label"
              value={draft.linkLabel}
              onChange={(v) => setField("linkLabel", v)}
              hint="Optional — leave empty to hide the link."
            />
            <TextField
              label="Link target"
              value={draft.linkHref}
              onChange={(v) => setField("linkHref", v)}
            />
          </div>
          <MediaPicker
            label="Optional image"
            value={draft.image}
            aspect="4 / 5"
            onChange={(v) => setField("image", v)}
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
                updateItem("services", "items", id, fields);
                onSaved("Service saved");
                onClose();
              }}
            >
              Save Service
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
