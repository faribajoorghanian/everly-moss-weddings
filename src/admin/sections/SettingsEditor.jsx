import { useRef, useState } from "react";
import { useContent } from "../../content/context";
import { SectionCard, ConfirmDialog, ToastStack } from "../ui";
import { useToasts } from "../hooks";

/** Backup, restore and reset of all site content. */
export default function SettingsEditor() {
  const { exportJson, importJson, resetToDefaults } = useContent();
  const { toasts, push } = useToasts();
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef(null);

  const download = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "everly-moss-content.json";
    link.click();
    URL.revokeObjectURL(url);
    push("Content exported");
  };

  const onFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importJson(String(reader.result));
        push("Content imported");
      } catch (e) {
        push(e.message || "Import failed", "error");
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      <SectionCard
        title="Backup & restore"
        description="Export all website content as JSON, or import a previous export."
      >
        <div className="a-savebar__actions">
          <button type="button" className="btn btn--ghost" onClick={download}>
            Export Content (JSON)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            id="import-file"
            className="visually-hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <label htmlFor="import-file" className="btn btn--ghost">
            Import Content…
          </label>
        </div>
      </SectionCard>

      <SectionCard
        title="Reset website content"
        description="Discard every edit made in this browser and restore the original shipped content."
      >
        <button type="button" className="btn btn--danger" onClick={() => setConfirmReset(true)}>
          Reset to Original Content
        </button>
      </SectionCard>

      <SectionCard
        title="About this prototype"
        description="What is real, and what a production deployment would change."
      >
        <div className="a-prose">
          <p>
            Content edits are stored in this browser (localStorage) and rendered
            live on the public site through a single content provider — the same
            architecture a real CMS would use, with the storage layer swapped.
          </p>
          <p>
            <strong>Prototype-only:</strong> the /admin login is a client-side
            demo gate; content lives in the browser rather than a server; image
            uploads are capped at 400 KB.
          </p>
          <p>
            <strong>For production:</strong> point
            src/content/persistence.js at a real API (server-side auth with
            httpOnly session cookies, hashed credentials, server-authorized
            writes, rate limiting, real media storage such as S3), and the rest
            of the application works unchanged.
          </p>
        </div>
      </SectionCard>

      {confirmReset ? (
        <ConfirmDialog
          title="Reset all content?"
          message="Every edit stored in this browser will be discarded and the original website content restored. This cannot be undone."
          confirmLabel="Reset Everything"
          onConfirm={() => {
            resetToDefaults();
            setConfirmReset(false);
            push("Content reset to originals");
          }}
          onCancel={() => setConfirmReset(false)}
        />
      ) : null}

      <ToastStack toasts={toasts} />
    </>
  );
}
