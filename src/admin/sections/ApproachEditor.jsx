import { useState } from "react";
import { useContent } from "../../content/context";
import { SectionCard, SaveBar, TextField, TextArea, ReorderButtons, ConfirmDialog, EmptyState, ToastStack } from "../ui";
import { useDraft, useToasts } from '../hooks';

const blankStep = () => ({
  name: "New Step",
  description: "",
});

/**
 * Our Approach: section copy + numbered steps with add / edit / delete / reorder.
 */
export default function ApproachEditor({ onSaved }) {
  const { content, updateSection, addItem, removeItem, moveItem } = useContent();
  const { draft, setField, reset, dirty } = useDraft({
    eyebrow: content.approach.eyebrow,
    title: content.approach.title,
  });
  const { toasts, push } = useToasts();
  const [confirmId, setConfirmId] = useState(null);
  const [editingId, setEditing] = useState(null);

  const save = () => {
    updateSection("approach", { eyebrow: draft.eyebrow, title: draft.title });
    onSaved("Approach saved");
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
        </div>
      </SectionCard>

      <SectionCard
        title="Steps"
        description="Shown left to right on desktop, stacked on mobile, in this order."
        actions={
          <button
            type="button"
            className="btn btn--solid btn--sm"
            onClick={() => {
              addItem("approach", "steps", blankStep());
              push("Step added");
            }}
          >
            Add Step
          </button>
        }
      >
        {content.approach.steps.length === 0 ? (
          <EmptyState
            title="No steps yet"
            message="Add the stages of your planning process."
          />
        ) : (
          <div className="a-list">
            {content.approach.steps.map((step, i) => (
              <div className="a-row" key={step.id}>
                <ReorderButtons
                  onUp={() => moveItem("approach", "steps", step.id, -1)}
                  onDown={() => moveItem("approach", "steps", step.id, 1)}
                  upDisabled={i === 0}
                  downDisabled={i === content.approach.steps.length - 1}
                />
                <div className="a-row__body">
                  <p className="a-row__title">
                    <span className="a-step-number">{String(i + 1).padStart(2, "0")}</span>{" "}
                    {step.name}
                  </p>
                  <p className="a-row__meta">{step.description}</p>
                </div>
                <div className="a-row__actions">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setEditing(step.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn--danger btn--sm"
                    onClick={() => setConfirmId(step.id)}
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
        <StepEditor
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
          title="Delete this step?"
          message={`"${content.approach.steps.find((s) => s.id === confirmId)?.name}" will be removed. This cannot be undone.`}
          onConfirm={() => {
            removeItem("approach", "steps", confirmId);
            setConfirmId(null);
            push("Step deleted");
          }}
          onCancel={() => setConfirmId(null)}
        />
      ) : null}

      <ToastStack toasts={toasts} />
    </>
  );
}

function StepEditor({ id, onClose, onSaved }) {
  const { content, updateItem } = useContent();
  const step = content.approach.steps.find((s) => s.id === id);
  const { draft, setField, reset, dirty } = useDraft(step);

  return (
    <div className="a-modal-backdrop" role="presentation">
      <div className="a-modal a-modal--editor" role="dialog" aria-modal="true" aria-label="Edit step">
        <div className="a-editor__head">
          <h3>Edit step</h3>
          <button type="button" className="mp__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Step name"
            value={draft.name}
            onChange={(v) => setField("name", v)}
          />
          <TextArea
            label="Description"
            value={draft.description}
            onChange={(v) => setField("description", v)}
            rows={3}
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
                updateItem("approach", "steps", id, fields);
                onSaved("Step saved");
                onClose();
              }}
            >
              Save Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
