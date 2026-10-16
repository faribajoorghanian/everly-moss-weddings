import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import RevealImage from "./RevealImage";
import "./About.css";

export default function About() {
  const { about } = useContent().content;

  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media-col">
          <RevealImage
            src={about.image}
            alt={about.imageAlt}
            ratio="4 / 5"
            className="about__media"
            loading="lazy"
          />
          {about.caption ? (
            <Reveal className="about__caption" delay={160}>
              <p>{about.caption}</p>
            </Reveal>
          ) : null}
        </div>

        <div className="about__text">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="title" id="about-title">
              {richText(about.title)}
            </h2>
          </Reveal>
          <Reveal as="p" className="lede about__lede" delay={120}>
            {about.lede}
          </Reveal>
          {about.second ? (
            <Reveal as="p" className="about__second" delay={200}>
              {about.second}
            </Reveal>
          ) : null}

          {about.values.length > 0 ? (
            <ul className="about__values">
              {about.values.map((value, i) => (
                <Reveal as="li" key={value.id} className="about__value" delay={120 + i * 90}>
                  <h3>{value.title}</h3>
                  <p>{value.body}</p>
                </Reveal>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
