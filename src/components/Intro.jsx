import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import ArrowLink from "./ArrowLink";
import "./Intro.css";

export default function Intro() {
  const { intro } = useContent().content;

  return (
    <section className="intro section" aria-labelledby="intro-title">
      <div className="container intro__inner">
        <Reveal as="p" className="eyebrow eyebrow--center">
          {intro.eyebrow}
        </Reveal>
        <Reveal as="h2" className="title intro__title" id="intro-title" delay={100}>
          {richText(intro.title)}
        </Reveal>
        <Reveal className="intro__copy" delay={200}>
          {intro.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </Reveal>
        {intro.link?.label ? (
          <Reveal delay={300}>
            <ArrowLink href={intro.link.href}>{intro.link.label}</ArrowLink>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
