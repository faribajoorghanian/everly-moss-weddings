import { useContent } from "../content/context";
import richText from "../content/richText";
import Reveal from "./Reveal";
import RevealImage from "./RevealImage";
import ArrowLink from "./ArrowLink";
import useNow from "../hooks/useNow";
import { isPostLive } from "../content/scheduling";
import "./Journal.css";

/** Live posts (published, or scheduled and past their time), newest first. */
function livePosts(posts, now) {
  return posts
    .filter((post) => isPostLive(post, now))
    .slice()
    .sort((a, b) => String(b.sortDate ?? "").localeCompare(String(a.sortDate ?? "")));
}

export default function Journal() {
  const { journal } = useContent().content;
  const now = useNow();
  const posts = livePosts(journal.posts, now);

  return (
    <section className="journal section" id="journal" aria-labelledby="journal-title">
      <div className="container">
        <div className="section-head section-head--split">
          <Reveal>
            <p className="eyebrow">{journal.eyebrow}</p>
            <h2 className="title" id="journal-title">
              {richText(journal.title)}
            </h2>
          </Reveal>
          <Reveal as="p" className="lede" delay={120}>
            {journal.lede}
          </Reveal>
        </div>

        {posts.length === 0 ? (
          <Reveal as="p" className="journal__empty">
            {journal.emptyMessage}
          </Reveal>
        ) : (
          <ul className="journal__grid">
            {posts.map((article, i) => (
              <Reveal as="li" key={article.id} delay={i * 130}>
                <article className="journal-card">
                  {article.image ? (
                    <RevealImage
                      src={article.image}
                      alt={article.imageAlt}
                      ratio="10 / 7"
                      delay={i * 130}
                    />
                  ) : null}
                  <p className="journal-card__meta">
                    <span className="journal-card__category">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </p>
                  <h3 className="journal-card__title">
                    <a href="#journal">{article.title}</a>
                  </h3>
                  <p className="journal-card__excerpt">{article.excerpt}</p>
                  <ArrowLink href="#journal" className="journal-card__read">
                    {journal.readMoreLabel}
                  </ArrowLink>
                </article>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
