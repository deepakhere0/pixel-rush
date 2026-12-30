/** Clears the session cookie. Fire and forget: the link that calls this is already leaving the page. */
export const signOut = () =>
  void fetch("/api/auth/logout", { method: "POST", keepalive: true }).catch(() => {});
