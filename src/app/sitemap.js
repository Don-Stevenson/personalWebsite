import { caseStudies, workPath } from "../content/caseStudies"
import { siteUrl } from "../content/site"

export default function sitemap() {
  const pages = ["/", "/work/", "/about/", "/contact/"]
  return [
    ...pages.map(path => ({ url: `${siteUrl}${path}` })),
    ...caseStudies.map(({ slug }) => ({ url: `${siteUrl}${workPath(slug)}` })),
  ]
}
