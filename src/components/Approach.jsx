import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import "./Approach.css";

export default function Approach() {
  const { approach } = useContent().content;

  return (
    <section className="approach section" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="approach__head">
          <Reveal>
            <p className="eyebrow eyebrow--center eyebrow--light">{approach.eyebrow}</p>
          </Reveal>
          <Reveal as="h2" className="title approach__title" id="approach-title" delay={110}>
            {richText(approach.title)}
          </Reveal>
        </div>

        <ol className="approach__stages">
          {approach.steps.map((stage, i) => (
            <Reveal as="li" key={stage.id} className="stage" delay={i * 140}>
              <div className="stage__inner">
                <span className="stage__number" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="stage__name">{stage.name}</h3>
                <p className="stage__body">{stage.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
