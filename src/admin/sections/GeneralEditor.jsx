import { useContent } from "../../content/context";
import { SectionCard, SaveBar, TextField, TextArea, ReorderButtons } from "../ui";
import { useDraft } from "../hooks";
import MediaPicker from "../MediaPicker";

/**
 * Brand, navigation labels, header CTA, hero and footer/contact content.
 */
export default function GeneralEditor({ onSaved }) {
  const { content, updateRoot } = useContent();
  const { draft, setField, reset, dirty } = useDraft({
    brand: content.brand,
    nav: content.nav,
    headerCta: content.headerCta,
    hero: content.hero,
    footer: content.footer,
  });

  const save = () => {
    updateRoot({
      brand: draft.brand,
      nav: draft.nav,
      headerCta: draft.headerCta,
      hero: draft.hero,
      footer: draft.footer,
    });
    onSaved("General content saved");
  };

  return (
    <>
      <SectionCard
        title="Brand"
        description="The wordmark shown in the navigation and the mobile menu."
      >
        <div className="a-form-grid">
          <TextField
            label="Brand name"
            value={draft.brand.name}
            onChange={(v) => setField("brand.name", v)}
          />
          <TextField
            label="Brand tag"
            value={draft.brand.tag}
            onChange={(v) => setField("brand.tag", v)}
            hint="The small uppercase word under the name."
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Navigation"
        description="Labels for the five site links. Reordering changes the menu order."
      >
        <div className="a-list">
          {draft.nav.map((link, i) => (
            <div className="a-row" key={link.id}>
              <ReorderButtons
                onUp={() => setField("nav", swap(draft.nav, i, -1))}
                onDown={() => setField("nav", swap(draft.nav, i, 1))}
                upDisabled={i === 0}
                downDisabled={i === draft.nav.length - 1}
              />
              <div className="a-row__body a-form-grid">
                <TextField
                  label={`Label ${String(i + 1).padStart(2, "0")}`}
                  value={link.label}
                  onChange={(v) => setField(`nav.${i}.label`, v)}
                />
                <TextField
                  label="Anchor link"
                  value={link.href}
                  onChange={(v) => setField(`nav.${i}.href`, v)}
                  hint="Section id, e.g. #services"
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Header call-to-action">
        <div className="a-form-grid">
          <TextField
            label="Button label"
            value={draft.headerCta.label}
            onChange={(v) => setField("headerCta.label", v)}
          />
          <TextField
            label="Button link"
            value={draft.headerCta.href}
            onChange={(v) => setField("headerCta.href", v)}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Hero"
        description="The full-screen photograph and headline at the top of the site."
      >
        <div className="a-form-grid a-form-grid--wide">
          <TextField
            label="Kicker"
            value={draft.hero.kicker}
            onChange={(v) => setField("hero.kicker", v)}
            hint="Small uppercase line above the headline."
          />
          <TextField
            label="Headline"
            value={draft.hero.title}
            onChange={(v) => setField("hero.title", v)}
          />
          <TextField
            label="Headline accent (italic line)"
            value={draft.hero.titleAccent}
            onChange={(v) => setField("hero.titleAccent", v)}
          />
          <TextArea
            label="Description"
            value={draft.hero.description}
            onChange={(v) => setField("hero.description", v)}
            rows={3}
          />
          <div className="a-form-grid">
            <TextField
              label="Primary CTA label"
              value={draft.hero.primaryCta.label}
              onChange={(v) => setField("hero.primaryCta.label", v)}
            />
            <TextField
              label="Primary CTA link"
              value={draft.hero.primaryCta.href}
              onChange={(v) => setField("hero.primaryCta.href", v)}
            />
            <TextField
              label="Secondary link label"
              value={draft.hero.secondaryCta.label}
              onChange={(v) => setField("hero.secondaryCta.label", v)}
            />
            <TextField
              label="Secondary link"
              value={draft.hero.secondaryCta.href}
              onChange={(v) => setField("hero.secondaryCta.href", v)}
            />
          </div>
          <MediaPicker
            label="Hero image"
            value={draft.hero.image}
            aspect="16 / 9"
            onChange={(v) => setField("hero.image", v)}
          />
          <TextField
            label="Hero image alt text"
            value={draft.hero.imageAlt}
            onChange={(v) => setField("hero.imageAlt", v)}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Footer & contact"
        description="Footer wordmark, contact details and location line."
      >
        <div className="a-form-grid">
          <TextField
            label="Footer wordmark"
            value={draft.footer.wordmark}
            onChange={(v) => setField("footer.wordmark", v)}
          />
          <TextField
            label="Footer tagline"
            value={draft.footer.tagline}
            onChange={(v) => setField("footer.tagline", v)}
          />
          <TextField
            label="Email"
            value={draft.footer.email}
            onChange={(v) => setField("footer.email", v)}
          />
          <TextField
            label="Instagram URL"
            value={draft.footer.instagram}
            onChange={(v) => setField("footer.instagram", v)}
          />
          <TextField
            label="Location line"
            value={draft.footer.location}
            onChange={(v) => setField("footer.location", v)}
          />
          <TextField
            label="Copyright name"
            value={draft.footer.copyrightName}
            onChange={(v) => setField("footer.copyrightName", v)}
          />
          <TextField
            label="Credit note"
            value={draft.footer.credit}
            onChange={(v) => setField("footer.credit", v)}
          />
        </div>
      </SectionCard>

      <SaveBar dirty={dirty} onSave={save} onCancel={reset} />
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
