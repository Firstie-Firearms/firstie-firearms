import "server-only"

export const CART_COOKIE = "bc_cart_id"
export const CART_COOKIE_OPTIONS = {
  httpOnly: true,
  // The v0 preview renders the app in a cross-site iframe, where SameSite=Lax cookies
  // are not sent on fetch requests; None+Secure keeps cart edits working there.
  sameSite: "none" as const,
  secure: true,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
}
