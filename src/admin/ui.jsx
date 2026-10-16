/** Shared admin UI primitives (components only — hooks live in hooks.js). */
import { BADGE_LABELS } from "../content/scheduling";

export function Field({ label, hint, children }) {
  return (
    <label className="a-field">
      <span className="a-field__label">{label}</span>
      {children}
      {hint ? <span className="a-field__hint">{hint}</span> : null}
    </label>
  );
}

export function TextField({ label, hint, value, onChange, ...rest }) {
  return (
    <Field label={label} hint={hint}>
      <input
        className="a-input"
        type="text"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </Field>
  );
}

export function TextArea({ label, hint, value, onChange, rows = 4, ...rest }) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        className="a-input a-input--area"
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </Field>
  );
}

export function Toggle({ label, checked, onChange, onLabel = "Published", offLabel = "Draft" }) {
  return (
    <div className="a-field">
      <span className="a-field__label">{label}</span>
      <button
        type="button"
        className={`a-toggle ${checked ? "is-on" : ""}`}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
      >
        <span className="a-toggle__knob" aria-hidden="true" />
        <span className="a-toggle__text">{checked ? onLabel : offLabel}</span>
      </button>
    </div>
  );
}

export function SectionCard({ title, description, children, actions }) {
  return (
    <section className="a-card">
      {(title || actions) && (
        <header className="a-card__head">
          <div>
            {title ? <h2 className="a-card__title">{title}</h2> : null}
            {description ? <p className="a-card__desc">{description}</p> : null}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}

export function SaveBar({ dirty, onSave, onCancel, extra }) {
  return (
    <div className={`a-savebar ${dirty ? "is-visible" : ""}`}>
      <p className="a-savebar__note">{dirty ? "You have unsaved changes" : ""}</p>
      <div className="a-savebar__actions">
        {extra}
        <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={!dirty}>
          Cancel
        </button>
        <button type="button" className="btn btn--solid" onClick={onSave} disabled={!dirty}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="a-empty">
      <p className="a-empty__title">{title}</p>
      {message ? <p className="a-empty__message">{message}</p> : null}
      {action}
    </div>
  );
}

export function ReorderButtons({ onUp, onDown, upDisabled, downDisabled }) {
  return (
    <span className="a-reorder">
      <button type="button" onClick={onUp} disabled={upDisabled} aria-label="Move up" title="Move up">
        ↑
      </button>
      <button type="button" onClick={onDown} disabled={downDisabled} aria-label="Move down" title="Move down">
        ↓
      </button>
    </span>
  );
}

export function StatusBadge({ state, published, time }) {
  const resolved = state ?? (published ? "published" : "draft");
  return (
    <span className={`a-badge a-badge--${resolved}`}>
      {BADGE_LABELS[resolved] ?? resolved}
      {resolved === "scheduled" && time ? ` · ${time}` : ""}
    </span>
  );
}

export function ConfirmDialog({ title, message, confirmLabel = "Delete", onConfirm, onCancel }) {
  return (
    <div className="a-modal-backdrop" role="presentation">
      <div className="a-modal a-modal--confirm" role="alertdialog" aria-modal="true" aria-label={title}>
        <h3 className="a-modal__title">{title}</h3>
        <p className="a-modal__message">{message}</p>
        <div className="a-modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Keep it
          </button>
          <button type="button" className="btn btn--danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ToastStack({ toasts }) {
  return (
    <div className="a-toasts" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`a-toast a-toast--${toast.tone}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}
