import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import RevealImage from "./RevealImage";
import ArrowLink from "./ArrowLink";
import "./Services.css";

export default function Services() {
  const { services } = useContent().content;

  return (
    <section className="services section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--split">
          <Reveal>
            <p className="eyebrow">{services.eyebrow}</p>
            <h2 className="title" id="services-title">
              {richText(services.title)}
            </h2>
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            {services.lede}
          </Reveal>
        </div>

        <ul className="services__list">
          {services.items.map((service, i) => (
            <Reveal
              as="li"
              key={service.id}
              className="service"
              delay={i * 130}
            >
              <span className="service__index" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="service__body">
                <h3 className="service__name">{service.title}</h3>
                <p className="service__summary">{service.summary}</p>
                {service.detail ? (
                  <p className="service__detail">{service.detail}</p>
                ) : null}
                {service.linkLabel ? (
                  <p className="service__link">
                    <ArrowLink href={service.linkHref || "#contact"}>
                      {service.linkLabel}
                    </ArrowLink>
                  </p>
                ) : null}
              </div>
              {service.image ? (
                <div className="service__thumb">
                  <img src={service.image} alt="" loading="lazy" decoding="async" />
                </div>
              ) : null}
            </Reveal>
          ))}
        </ul>

        {services.bannerImage ? (
          <Reveal className="services__media" y={0}>
            <RevealImage
              src={services.bannerImage}
              alt={services.bannerAlt}
              ratio="21 / 9"
              loading="lazy"
            />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
