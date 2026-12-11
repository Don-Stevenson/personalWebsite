import { notFound } from "next/navigation"
import CaseStudyPage from "../../../views/CaseStudyPage"
import {
  caseStudies,
  getCaseStudy,
  getNextCaseStudy,
  workPath,
} from "../../../content/caseStudies"

// Only the case studies in the content file exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}

  return {
    title: study.title,
    description: study.oneLiner,
    alternates: { canonical: workPath(slug) },
    openGraph: {
      title: study.title,
      description: study.oneLiner,
      url: workPath(slug),
      type: "article",
    },
  }
}

export default async function Page({ params }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  return <CaseStudyPage study={study} next={getNextCaseStudy(slug)} />
}
