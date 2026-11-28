import { DEFAULT_RESUME_CONTENT } from "../constants/resumeContent.constant"
import type { ResumeContent, ResumeContentPatch } from "../types/resumeContent.type"

export const mergeResumeContent = (patch: ResumeContentPatch | undefined): ResumeContent => ({
	headline: patch?.headline ?? DEFAULT_RESUME_CONTENT.headline,
	name: patch?.name ?? DEFAULT_RESUME_CONTENT.name,
	tagline: patch?.tagline ?? DEFAULT_RESUME_CONTENT.tagline,
	aboutParagraphs: patch?.aboutParagraphs ?? DEFAULT_RESUME_CONTENT.aboutParagraphs,
	competencies: patch?.competencies ?? DEFAULT_RESUME_CONTENT.competencies,
	works: patch?.works ?? DEFAULT_RESUME_CONTENT.works,
	projects: patch?.projects ?? DEFAULT_RESUME_CONTENT.projects,
	education: patch?.education ?? DEFAULT_RESUME_CONTENT.education
})
