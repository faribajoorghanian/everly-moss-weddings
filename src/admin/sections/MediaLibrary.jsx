import { useRef, useState } from "react";
import { bundledMedia } from "../../content/defaultContent";
import { addUpload, fileToDataUrl, listUploads, removeUpload } from "../mediaStore";
import { ToastStack, EmptyState } from "../ui";
import { useToasts } from "../hooks";

/** Simple media library: bundled site images + browser-stored uploads. */
export default function MediaLibrary() {
  const { toasts, push } = useToasts();
  const [uploads, setUploads] = useState(listUploads);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const onFile = async (file) => {
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      const result = addUpload(dataUrl, file.name);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setUploads(listUploads());
      setError("");
      push("Image uploaded");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <section className="a-card">
        <header className="a-card__head">
          <div>
            <h2 className="a-card__title">Upload an image</h2>
            <p className="a-card__desc">
              Uploaded images are stored in this browser (prototype limit: 400 KB
              per image) and become available to every image picker in the admin.
            </p>
          </div>
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              id="media-file"
              className="visually-hidden"
              onChange={(e) => onFile(e.target.files?.[0])}
            />
            <label htmlFor="media-file" className="btn btn--solid btn--sm">
              Select a file…
            </label>
          </div>
        </header>
        {error ? (
          <p className="mp__error" role="alert">
            {error}
          </p>
        ) : null}
      </section>

      <section className="a-card">
        <header className="a-card__head">
          <div>
            <h2 className="a-card__title">Site library</h2>
            <p className="a-card__desc">Photography bundled with the website.</p>
          </div>
        </header>
        <div className="mp__grid">
          {bundledMedia.map((media) => (
            <div key={media.url} className="mp__cell">
              <img src={media.url} alt={media.label} />
              <span>{media.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="a-card">
        <header className="a-card__head">
          <div>
            <h2 className="a-card__title">Your uploads</h2>
            <p className="a-card__desc">Stored locally in this browser.</p>
          </div>
        </header>
        {uploads.length === 0 ? (
          <EmptyState
            title="No uploads yet"
            message="Images you upload will appear here and inside every image picker."
          />
        ) : (
          <div className="mp__grid">
            {uploads.map((entry) => (
              <div key={entry.id} className="mp__cell">
                <img src={entry.url} alt={entry.label} />
                <span>{entry.label}</span>
                <button
                  type="button"
                  className="mp__cell-remove"
                  aria-label={`Delete ${entry.label}`}
                  onClick={() => {
                    removeUpload(entry.id);
                    setUploads(listUploads());
                    push("Upload deleted");
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <ToastStack toasts={toasts} />
    </>
  );
}
