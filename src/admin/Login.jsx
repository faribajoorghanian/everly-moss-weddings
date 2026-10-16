import { useState } from "react";
import { DEMO_CREDENTIALS, login } from "./auth";

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      onSuccess();
    } else {
      setError("That email or password doesn't match the studio account.");
    }
  };

  return (
    <div className="login">
      <form className="login__card" onSubmit={submit}>
        <div className="login__brand">
          <p className="login__brand-name">Everly &amp; Moss</p>
          <p className="login__brand-tag">Studio Admin</p>
        </div>

        <h1 className="login__title">Sign in to manage your website</h1>

        {error ? (
          <p className="login__error" role="alert">
            {error}
          </p>
        ) : null}

        <label className="a-field">
          <span className="a-field__label">Email</span>
          <input
            className="a-input"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="a-field">
          <span className="a-field__label">Password</span>
          <input
            className="a-input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit" className="btn btn--solid">
          Sign In
        </button>

        <p className="login__demo">
          <strong>Prototype notice:</strong> this login guards the demo only and
          is not production security. Demo credentials —{" "}
          <code>{DEMO_CREDENTIALS.email}</code> / <code>{DEMO_CREDENTIALS.password}</code>
        </p>

        <a className="login__back" href="/">
          ← Back to the website
        </a>
      </form>
    </div>
  );
}
