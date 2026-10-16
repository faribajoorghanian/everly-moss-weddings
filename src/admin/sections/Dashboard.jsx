import { useContent } from "../../content/context";
import { SectionCard } from "../ui";
import { isPostLive } from "../../content/scheduling";

/** Overview: content stats and quick links. */
export default function Dashboard({ go }) {
  const { content } = useContent();

  const publishedPosts = content.journal.posts.filter((p) => isPostLive(p)).length;

  const stats = [
    { number: content.services.items.length, label: "Services" },
    { number: content.weddings.items.length, label: "Featured weddings" },
    { number: content.approach.steps.length, label: "Approach steps" },
    { number: `${publishedPosts}/${content.journal.posts.length}`, label: "Published posts" },
  ];

  const quickLinks = [
    { id: "general", title: "General content", desc: "Brand, navigation, hero and footer" },
    { id: "weddings", title: "Featured weddings", desc: "Add or refine project stories" },
    { id: "journal", title: "Journal", desc: "Write, publish and manage posts" },
    { id: "media", title: "Media", desc: "Site library and uploads" },
  ];

  return (
    <>
      <div className="a-stats">
        {stats.map((stat) => (
          <div className="a-stat" key={stat.label}>
            <p className="a-stat__number">{stat.number}</p>
            <p className="a-stat__label">{stat.label}</p>
          </div>
        ))}
      </div>

      <SectionCard
        title="Quick actions"
        description="Jump straight to the most-used parts of the studio."
      >
        <div className="a-quick">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={`/admin/${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(`/admin/${link.id}`);
              }}
            >
              <span className="a-quick__title">{link.title}</span>
              <span className="a-quick__desc">{link.desc}</span>
            </a>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="How content reaches the website"
        description="Edits here update the public site immediately — the site and this panel share one content source."
      >
        <div className="a-prose">
          <p>
            Text fields you edit are applied with each section's <strong>Save
            Changes</strong> button; list changes (adding, deleting, reordering,
            publishing) apply right away. Everything is stored in this browser —
            use <strong>Settings</strong> to export a JSON backup or reset to the
            original content.
          </p>
        </div>
      </SectionCard>
    </>
  );
}
