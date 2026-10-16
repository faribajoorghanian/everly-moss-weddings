import { useEffect, useState } from "react";
import { usePath } from "../router/usePath";
import { isLoggedIn, logout } from "./auth";
import { useContent } from "../content/context";
import { ToastStack } from "./ui";
import { useToasts } from "./hooks";
import Login from "./Login";
import Dashboard from "./sections/Dashboard";
import GeneralEditor from "./sections/GeneralEditor";
import AboutEditor from "./sections/AboutEditor";
import ServicesEditor from "./sections/ServicesEditor";
import WeddingsEditor from "./sections/WeddingsEditor";
import ApproachEditor from "./sections/ApproachEditor";
import JournalEditor from "./sections/JournalEditor";
import FinalCtaEditor from "./sections/FinalCtaEditor";
import MediaLibrary from "./sections/MediaLibrary";
import SettingsEditor from "./sections/SettingsEditor";
import "./admin.css";

const SECTIONS = [
  { id: "", title: "Dashboard", subtitle: "Everything on your website, in one place." },
  { id: "general", title: "General Content", subtitle: "Brand, navigation, hero and footer." },
  { id: "about", title: "About", subtitle: "Studio story, image and values." },
  { id: "services", title: "Services", subtitle: "Ways of working shown on the site." },
  { id: "weddings", title: "Featured Weddings", subtitle: "Project stories with photography." },
  { id: "approach", title: "Our Approach", subtitle: "The numbered planning stages." },
  { id: "journal", title: "Journal", subtitle: "Write, publish and manage posts." },
  { id: "final-cta", title: "Final CTA", subtitle: "The closing invitation section." },
  { id: "media", title: "Media", subtitle: "Site library and uploaded images." },
  { id: "settings", title: "Settings", subtitle: "Backup, restore and reset content." },
];

export default function AdminApp() {
  const [path, navigate] = usePath();
  const [authenticated, setAuthenticated] = useState(isLoggedIn);
  const { content, storageWarning } = useContent();
  const { toasts, push } = useToasts();

  const slug = path.replace(/^\/admin\/?/, "").replace(/\/$/, "");
  const section = SECTIONS.find((s) => s.id === slug) ?? SECTIONS[0];

  useEffect(() => {
    document.title = `${section.title} — Everly & Moss Admin`;
  }, [section.title]);

  if (!authenticated) {
    return <Login onSuccess={() => setAuthenticated(true)} />;
  }

  const go = (to) => navigate(to);

  const renderSection = () => {
    switch (section.id) {
      case "":
        return <Dashboard go={go} />;
      case "general":
        return <GeneralEditor onSaved={push} />;
      case "about":
        return <AboutEditor onSaved={push} />;
      case "services":
        return <ServicesEditor onSaved={push} />;
      case "weddings":
        return <WeddingsEditor onSaved={push} />;
      case "approach":
        return <ApproachEditor onSaved={push} />;
      case "journal":
        return <JournalEditor onSaved={push} />;
      case "final-cta":
        return <FinalCtaEditor onSaved={push} />;
      case "media":
        return <MediaLibrary />;
      case "settings":
        return <SettingsEditor />;
      default:
        return <Dashboard go={go} />;
    }
  };

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <div className="admin__brand">
          <p className="admin__brand-name">Everly &amp; Moss</p>
          <p className="admin__brand-tag">Studio Admin</p>
        </div>

        <nav className="admin__nav" aria-label="Admin">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id || "dashboard"}>
                <a
                  href={`/admin/${s.id}`}
                  className={s.id === section.id ? "is-active" : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    go(`/admin/${s.id}`);
                  }}
                >
                  {s.title}
                  {s.id === "journal" ? (
                    <span className="admin__nav-count">
                      {content.journal.posts.length}
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin__foot">
          <a href="/" onClick={(e) => { e.preventDefault(); go("/"); }}>
            ← View website
          </a>
          <button type="button" onClick={() => { logout(); setAuthenticated(false); }}>
            Sign out
          </button>
          <p className="admin__foot-note">
            Prototype admin — content is stored in this browser only.
          </p>
        </div>
      </aside>

      <main className="admin__main">
        <div className="admin__topbar">
          <div>
            <h1 className="admin__title">{section.title}</h1>
            <p className="admin__subtitle">{section.subtitle}</p>
          </div>
          <a className="admin__view-site" href="/" onClick={(e) => { e.preventDefault(); go("/"); }}>
            View Website
          </a>
        </div>

        {storageWarning ? (
          <p className="admin__warning" role="alert">
            Browser storage is full — recent saves may not persist after reload.
            Remove large uploads or export your content from Settings.
          </p>
        ) : null}

        {renderSection()}
      </main>

      <ToastStack toasts={toasts} />
    </div>
  );
}
