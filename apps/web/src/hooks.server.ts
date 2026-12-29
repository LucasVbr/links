import { redirect } from "@sveltejs/kit";
import type { Handle } from "@sveltejs/kit/hooks";

/** Where the page lives. */
const CANONICAL_ORIGIN = "https://links.lucasvbr.dev";

/** The old address of the page: projects.lucasvbr.dev/links, and only that path. */
const ALIAS_HOST = "projects.lucasvbr.dev";
const ALIAS_PATH = "/links";

/** The path under the canonical origin, or null when the request is not for the old address. */
function aliasTarget(url: URL): string | null {
  if (url.hostname !== ALIAS_HOST) return null;
  if (
    url.pathname !== ALIAS_PATH &&
    !url.pathname.startsWith(`${ALIAS_PATH}/`)
  ) {
    return null;
  }
  const rest = url.pathname.slice(ALIAS_PATH.length) || "/";
  return `${CANONICAL_ORIGIN}${rest}${url.search}`;
}

export const handle: Handle = async ({ event, resolve }) => {
  const target = aliasTarget(event.url);
  if (target) {
    redirect(301, target, { external: [CANONICAL_ORIGIN] });
  }
  return resolve(event);
};
