import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import "./FinalCTA.css";

export default function FinalCTA() {
  const { finalCta } = useContent().content;

  return (
    <section className="final-cta" id="contact" aria-labelledby="final-cta-title">
      <div className="container final-cta__inner">
        <Reveal as="p" className="eyebrow eyebrow--center eyebrow--light">
          {finalCta.eyebrow}
        </Reveal>
        <Reveal
          as="h2"
          className="title final-cta__title"
          id="final-cta-title"
          delay={110}
        >
          {richText(finalCta.title)}
        </Reveal>
        <Reveal as="p" className="final-cta__text" delay={200}>
          {finalCta.description}
        </Reveal>
        {finalCta.buttonLabel ? (
          <Reveal delay={300}>
            <a className="btn btn--ivory" href={finalCta.buttonHref}>
              {finalCta.buttonLabel}
            </a>
          </Reveal>
        ) : null}
        <Reveal as="p" className="final-cta__note" delay={380}>
          {finalCta.note}
        </Reveal>
      </div>
    </section>
  );
}
