import { redirect } from "@sveltejs/kit";
import type { Handle } from "@sveltejs/kit/hooks";

/** Where the page lives. */
const CANONICAL_ORIGIN = "https://links.lucasvbr.dev";

/** The domain of my other projects, each under its own path. */
const PROJECTS_HOST = "projects.lucasvbr.dev";

/** The old address of the page, on that domain. */
const ALIAS_PATH = "/links";

/** Where the projects are listed: that domain has no home page of its own. */
const PROJECTS_LIST = "https://github.com/LucasVbr";

/** Where to send a request for the projects' domain, or null for any other one. */
function projectsRedirect(
  url: URL,
): { status: 301 | 302; location: string } | null {
  if (url.hostname !== PROJECTS_HOST) return null;
  if (
    url.pathname === ALIAS_PATH ||
    url.pathname.startsWith(`${ALIAS_PATH}/`)
  ) {
    const rest = url.pathname.slice(ALIAS_PATH.length) || "/";
    return { status: 301, location: `${CANONICAL_ORIGIN}${rest}${url.search}` };
  }
  // Temporary, so that browsers forget it if the domain gets a home page
  return { status: 302, location: PROJECTS_LIST };
}

export const handle: Handle = async ({ event, resolve }) => {
  const target = projectsRedirect(event.url);
  if (target) {
    redirect(target.status, target.location, {
      external: [CANONICAL_ORIGIN, new URL(PROJECTS_LIST).origin],
    });
  }
  return resolve(event);
};
