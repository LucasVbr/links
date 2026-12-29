import { redirect } from "@sveltejs/kit";
import type { Handle } from "@sveltejs/kit/hooks";

/** Where the page lives. */
const CANONICAL_ORIGIN = "https://links.lucasvbr.dev";

/**
 * Other hosts that serve this app and must send visitors to the canonical one.
 * projects.lucasvbr.dev/links reaches the app with the /links prefix stripped.
 */
const ALIAS_HOSTS = new Set(["projects.lucasvbr.dev"]);

export const handle: Handle = async ({ event, resolve }) => {
  if (ALIAS_HOSTS.has(event.url.hostname)) {
    redirect(
      301,
      `${CANONICAL_ORIGIN}${event.url.pathname}${event.url.search}`,
      { external: [CANONICAL_ORIGIN] },
    );
  }
  return resolve(event);
};
