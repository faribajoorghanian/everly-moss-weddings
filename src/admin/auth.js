/**
 * PROTOTYPE-ONLY authentication.
 *
 * This is a cosmetic gate for the demo: credentials live in the client
 * bundle and the session flag sits in sessionStorage, so anyone can bypass
 * it by reading the code or clearing storage. It protects against casual
 * access only.
 *
 * For production you would need: server-side authentication (e.g. a
 * /admin/login endpoint verifying hashed credentials), httpOnly + Secure
 * session cookies, server-authorized write APIs, rate limiting, and HTTPS.
 * The persistence adapter (src/content/persistence.js) is the single place
 * to wire those APIs in.
 */

const SESSION_KEY = "em-admin-session";

// Demo credentials — intentionally shown on the login screen.
export const DEMO_CREDENTIALS = {
  email: "admin@everlyandmoss.com",
  password: "everly-moss",
};

export function isLoggedIn() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "active";
  } catch {
    return false;
  }
}

export function login(email, password) {
  const ok =
    email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    password === DEMO_CREDENTIALS.password;
  if (ok) {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "active");
    } catch {
      /* storage unavailable — session simply won't persist */
    }
  }
  return ok;
}

export function logout() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}
