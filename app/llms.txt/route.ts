import { advicePages } from "@/lib/content/advice"
import { regions } from "@/lib/content/areas"
import { brands } from "@/lib/content/brands"
import { industries, industryPath } from "@/lib/content/industries"
import { problems } from "@/lib/content/problems"
import { services } from "@/lib/content/services"
import { fridgeTypes } from "@/lib/content/types"
import { absoluteUrl } from "@/lib/seo"
import { site } from "@/lib/site"

export const dynamic = "force-static"

/**
 * /llms.txt: a plain summary of the business and its main pages for AI
 * assistants and answer engines (https://llmstxt.org). Built from the same
 * content records as the pages, so it never lists a page that does not exist.
 */
export function GET() {
  const link = (label: string, path: string, note?: string) =>
    `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`

  const lines = [
    `# ${site.name}`,
    "",
    `> Mobile fridge and freezer repairs and regassing across Harare, Zimbabwe, 24 hours a day, 7 days a week. Fridges and freezers only: home fridges, chest and upright freezers and commercial refrigeration such as chillers, display fridges and cold rooms.`,
    "",
    "Key facts:",
    `- Phone: ${site.phonePrimaryDisplay} (main; the site's WhatsApp links use this number) and ${site.phoneSecondaryDisplay}`,
    "- Hours: open 24 hours, 7 days a week",
    "- Coverage: technicians travel to the customer's home or business anywhere in Harare (North, South, East and West), including Chitungwiza, Ruwa and Norton. There is no walk-in workshop or street address.",
    "- Repairs are diagnosed and priced on site before any work starts. The site does not publish fixed prices.",
    `- Booking: ${absoluteUrl("/book-a-repair")}`,
    "",
    "## Services",
    ...services.map((s) => link(s.shortName, s.path)),
    "",
    "## Repairs by fridge type",
    ...fridgeTypes.map((t) => link(t.name, `/${t.slug}`)),
    "",
    "## Commercial refrigeration by business",
    ...industries.map((i) => link(i.name, industryPath(i))),
    "",
    "## Fridge problems and fault guides",
    ...problems.map((p) => link(p.name, `/problems/${p.slug}`, p.question)),
    "",
    "## Guides",
    ...advicePages.map((a) => link(a.shortName, a.path)),
    "",
    "## Areas",
    link("All areas we cover", "/areas"),
    ...regions.map((r) => link(r.name, `/areas/${r.slug}`)),
    "",
    "## Brands",
    link("All brands we repair", "/brands"),
    ...brands.map((b) => link(`${b.name} fridge repairs`, `/${b.slug}`)),
    "",
    "## Contact",
    link("Contact", "/contact"),
    link("Frequently asked questions", "/faq"),
    "",
  ]
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
