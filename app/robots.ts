import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export const dynamic = "force-static"

/**
 * Everything is open to every crawler. Search and AI answer crawlers are
 * also named one by one, so it is explicit that they are welcome: being
 * quoted by AI assistants is a goal for this site, not a risk.
 */
const namedCrawlers = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: namedCrawlers, allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
