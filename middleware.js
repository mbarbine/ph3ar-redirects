// Host-based 308 redirects for ph3ar.com subdomains.
// (vercel.json redirects are not applied by this project's static build,
// so this Edge Middleware performs the same redirects.)
export const config = { runtime: "edge" };

const REDIRECTS = {
  "code.ph3ar.com": "https://github.com/ph3ar",
  "events.ph3ar.com": "https://portal.nova-labs.org/event-4408242",
  "facebook.ph3ar.com": "https://ph3ar.com",
  "twitch.ph3ar.com": "https://www.twitch.tv/friendsofph3ar",
  "stream.ph3ar.com": "https://www.twitch.tv/friendsofph3ar"
};

export function middleware(request) {
  const headers = request.headers;
  const host = typeof headers.get === "function" ? headers.get("host") : headers.host;
  const destination = REDIRECTS[host];
  if (destination) {
    return Response.redirect(destination, 308);
  }
}

export default middleware;
