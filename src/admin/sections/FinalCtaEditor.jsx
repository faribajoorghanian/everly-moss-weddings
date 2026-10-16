import { useContent } from "../../content/context";
import { SectionCard, SaveBar, TextField, TextArea } from "../ui";
import { useDraft } from "../hooks";

/** Final call-to-action section content. */
export default function FinalCtaEditor({ onSaved }) {
  const { content, updateSection } = useContent();
  const { draft, setField, reset, dirty } = useDraft(content.finalCta);

  const save = () => {
    updateSection("finalCta", draft);
    onSaved("Final CTA saved");
  };

  return (
    <>
      <SectionCard
        title="Final CTA"
        description="The closing section on deep green before the footer."
      >
        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Eyebrow"
            value={draft.eyebrow}
            onChange={(v) => setField("eyebrow", v)}
          />
          <TextField
            label="Heading"
            value={draft.title}
            onChange={(v) => setField("title", v)}
            hint="Wrap words in *asterisks* for the italic serif accent."
          />
          <TextArea
            label="Description"
            value={draft.description}
            onChange={(v) => setField("description", v)}
            rows={3}
          />
          <div className="a-form-grid">
            <TextField
              label="Button label"
              value={draft.buttonLabel}
              onChange={(v) => setField("buttonLabel", v)}
              hint="Leave empty to hide the button."
            />
            <TextField
              label="Button link"
              value={draft.buttonHref}
              onChange={(v) => setField("buttonHref", v)}
              hint="e.g. mailto:hello@everlyandmoss.com or #contact."
            />
          </div>
          <TextField
            label="Small note under the button"
            value={draft.note}
            onChange={(v) => setField("note", v)}
            hint="Optional — leave empty to hide."
          />
        </div>
      </SectionCard>

      <SaveBar dirty={dirty} onSave={save} onCancel={reset} />
    </>
  );
}
