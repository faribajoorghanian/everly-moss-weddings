import { useContent } from "../content/context";
import ArrowLink from "./ArrowLink";
import "./Hero.css";

export default function Hero() {
  const { hero } = useContent().content;

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero__media">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          width={2400}
          height={1500}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content container">
        <p className="hero__kicker" data-hero="1">
          {hero.kicker}
        </p>
        <h1 className="hero__title display" data-hero="2">
          {hero.title}
          {hero.titleAccent ? (
            <>
              <br />
              <em>{hero.titleAccent}</em>
            </>
          ) : null}
        </h1>
        <p className="hero__lede" data-hero="3">
          {hero.description}
        </p>
        <div className="hero__actions" data-hero="4">
          {hero.primaryCta?.label ? (
            <a className="btn btn--ghost-light" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
          ) : null}
          {hero.secondaryCta?.label ? (
            <ArrowLink href={hero.secondaryCta.href} light>
              {hero.secondaryCta.label}
            </ArrowLink>
          ) : null}
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <i className="hero__scroll-line" />
      </div>
    </section>
  );
}
