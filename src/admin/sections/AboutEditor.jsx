import { useState } from "react";
import { useContent } from "../../content/context";
import { SectionCard, SaveBar, TextField, TextArea, ReorderButtons, ConfirmDialog, ToastStack } from "../ui";
import { useDraft, useToasts } from '../hooks';
import MediaPicker from "../MediaPicker";

/** About section: intro copy, image, and the four studio values. */
export default function AboutEditor({ onSaved }) {
  const { content, updateSection } = useContent();
  const { draft, setField, reset, dirty } = useDraft(content.about);
  const { toasts, push } = useToasts();
  const [confirmValue, setConfirmValue] = useState(null);

  const save = () => {
    updateSection("about", draft);
    onSaved("About section saved");
  };

  return (
    <>
      <SectionCard title="About copy">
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
            label="Lead paragraph"
            value={draft.lede}
            onChange={(v) => setField("lede", v)}
            rows={5}
          />
          <TextArea
            label="Second paragraph"
            value={draft.second}
            onChange={(v) => setField("second", v)}
            rows={4}
            hint="Optional — leave empty to hide."
          />
          <TextArea
            label="Image caption"
            value={draft.caption}
            onChange={(v) => setField("caption", v)}
            rows={2}
            hint="Optional — leave empty to hide."
          />
        </div>
      </SectionCard>

      <SectionCard title="About image">
        <MediaPicker
          label="Image"
          value={draft.image}
          aspect="4 / 5"
          onChange={(v) => setField("image", v)}
        />
        <TextField
          label="Image alt text"
          value={draft.imageAlt}
          onChange={(v) => setField("imageAlt", v)}
        />
      </SectionCard>

      <SectionCard
        title="Studio values"
        description="The small uppercase-titled points under the About copy."
      >
        <div className="a-list">
          {draft.values.map((value, i) => (
            <div className="a-row" key={value.id}>
              <ReorderButtons
                onUp={() => setField("values", swap(draft.values, i, -1))}
                onDown={() => setField("values", swap(draft.values, i, 1))}
                upDisabled={i === 0}
                downDisabled={i === draft.values.length - 1}
              />
              <div className="a-row__body a-form-grid">
                <TextField
                  label="Title"
                  value={value.title}
                  onChange={(v) => setField(`values.${i}.title`, v)}
                />
                <TextField
                  label="Description"
                  value={value.body}
                  onChange={(v) => setField(`values.${i}.body`, v)}
                />
              </div>
              <div className="a-row__actions">
                <button
                  type="button"
                  className="btn btn--danger btn--sm"
                  onClick={() => setConfirmValue(value)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SaveBar dirty={dirty} onSave={save} onCancel={reset} />

      {confirmValue ? (
        <ConfirmDialog
          title="Delete this value?"
          message={`"${confirmValue.title}" will be removed from the About section when you save.`}
          onConfirm={() => {
            setField(
              "values",
              draft.values.filter((v) => v.id !== confirmValue.id)
            );
            setConfirmValue(null);
            push("Value removed — save to apply");
          }}
          onCancel={() => setConfirmValue(null)}
        />
      ) : null}

      <ToastStack toasts={toasts} />
    </>
  );
}

function swap(list, index, offset) {
  const next = [...list];
  const target = index + offset;
  if (target < 0 || target >= next.length) return list;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
