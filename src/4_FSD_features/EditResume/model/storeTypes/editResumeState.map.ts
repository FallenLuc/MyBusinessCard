import type { ResumeContent } from "@entities/Resume"

export type editResumeStateMap = {
	isEditing: boolean
	draft: ResumeContent | null
}
