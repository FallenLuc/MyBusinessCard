import type { ResumeContent } from "./resume.type"
import resumeJson from "./resume.json"

export const RESUME_CONTENT: ResumeContent = resumeJson

export type {
	EducationGroup,
	EducationItem,
	ProjectItem,
	ResumeContent,
	ResumeContentPatch,
	WorkItem
} from "./resume.type"
