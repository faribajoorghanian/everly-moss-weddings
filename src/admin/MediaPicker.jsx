import { useRef, useState } from "react";
import { bundledMedia } from "../content/defaultContent";
import { addUpload, fileToDataUrl, listUploads, removeUpload } from "./mediaStore";
import "./MediaPicker.css";

/**
 * Reusable image field: shows the current image, opens a picker dialog with
 * the bundled library, uploaded images, and a paste-a-URL option.
 */
export default function MediaPicker({ label, value, onChange, aspect = "16 / 9" }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("library");
  const [uploads, setUploads] = useState(listUploads);
  const [urlDraft, setUrlDraft] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  const openPicker = () => {
    setUploads(listUploads());
    setError("");
    setUrlDraft("");
    setOpen(true);
  };

  const choose = (url) => {
    onChange(url);
    setOpen(false);
  };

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
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="a-field">
      <span className="a-field__label">{label}</span>
      <div className="mp">
        <div className="mp__preview" style={{ aspectRatio: aspect }}>
          {value ? (
            <img src={value} alt="" />
          ) : (
            <span className="mp__placeholder">No image selected</span>
          )}
        </div>
        <div className="mp__actions">
          <button type="button" className="btn btn--ghost" onClick={openPicker}>
            Choose Image
          </button>
          {value ? (
            <button type="button" className="mp__clear" onClick={() => onChange("")}>
              Remove
            </button>
          ) : null}
        </div>

        {open ? (
          <div className="a-modal-backdrop" role="presentation">
            <div className="a-modal a-modal--media" role="dialog" aria-modal="true" aria-label="Choose an image">
              <div className="a-modal__head">
                <h3 className="a-modal__title">Choose an image</h3>
                <button type="button" className="mp__close" onClick={() => setOpen(false)} aria-label="Close">
                  ×
                </button>
              </div>

              <div className="mp__tabs" role="tablist">
                {["library", "upload", "url"].map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    className={`mp__tab ${tab === id ? "is-active" : ""}`}
                    onClick={() => { setTab(id); setError(""); }}
                  >
                    {id === "library" ? "Site Library" : id === "upload" ? "Upload" : "Image URL"}
                  </button>
                ))}
              </div>

              {error ? <p className="mp__error" role="alert">{error}</p> : null}

              {tab === "library" ? (
                <div className="mp__grid">
                  {bundledMedia.map((media) => (
                    <button
                      key={media.url}
                      type="button"
                      className={`mp__cell ${value === media.url ? "is-selected" : ""}`}
                      onClick={() => choose(media.url)}
                    >
                      <img src={media.url} alt="" />
                      <span>{media.label}</span>
                    </button>
                  ))}
                </div>
              ) : null}

              {tab === "upload" ? (
                <div className="mp__upload">
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => onFile(e.target.files?.[0])}
                    className="visually-hidden"
                    id="mp-file"
                  />
                  <label htmlFor="mp-file" className="btn btn--solid">
                    Select a file…
                  </label>
                  <p className="a-field__hint">
                    Images up to 400 KB are stored in the browser (prototype limit).
                  </p>
                  {uploads.length > 0 ? (
                    <div className="mp__grid">
                      {uploads.map((entry) => (
                        <div key={entry.id} className={`mp__cell ${value === entry.url ? "is-selected" : ""}`}>
                          <button type="button" className="mp__cell-img" onClick={() => choose(entry.url)}>
                            <img src={entry.url} alt="" />
                            <span>{entry.label}</span>
                          </button>
                          <button
                            type="button"
                            className="mp__cell-remove"
                            aria-label="Delete upload"
                            onClick={() => {
                              removeUpload(entry.id);
                              setUploads(listUploads());
                            }}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {tab === "url" ? (
                <div className="mp__url">
                  <input
                    className="a-input"
                    type="url"
                    placeholder="https://…"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn--solid"
                    onClick={() => {
                      if (urlDraft.trim()) choose(urlDraft.trim());
                    }}
                  >
                    Use This URL
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
