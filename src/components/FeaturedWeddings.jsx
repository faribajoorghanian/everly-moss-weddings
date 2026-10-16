import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import RevealImage from "./RevealImage";
import ArrowLink from "./ArrowLink";
import "./FeaturedWeddings.css";

export default function FeaturedWeddings() {
  const { weddings } = useContent().content;

  return (
    <section
      className="featured section section--tint"
      id="weddings"
      aria-labelledby="featured-title"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <Reveal>
            <p className="eyebrow">{weddings.eyebrow}</p>
            <h2 className="title" id="featured-title">
              {richText(weddings.title)}
            </h2>
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            {weddings.lede}
          </Reveal>
        </div>

        <div className="featured__list">
          {weddings.items.map((wedding, i) => (
            <article
              key={wedding.id}
              className={`wedding ${i % 2 === 1 ? "wedding--flip" : ""}`}
            >
              <RevealImage
                src={wedding.image}
                alt={wedding.imageAlt}
                ratio="4 / 5"
                className="wedding__media"
                delay={80}
              />
              <Reveal className="wedding__text" delay={200}>
                <p className="wedding__meta">{wedding.meta}</p>
                <h3 className="wedding__name">{wedding.name}</h3>
                <p className="wedding__description">{wedding.description}</p>
                {weddings.linkLabel ? (
                  <ArrowLink href={wedding.linkHref || weddings.linkHref || "#contact"}>
                    {weddings.linkLabel}
                  </ArrowLink>
                ) : null}
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
