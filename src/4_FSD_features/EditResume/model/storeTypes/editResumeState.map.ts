import type { ResumeContent } from "../../types/resumeContent.type"

export type editResumeStateMap = {
	isEditing: boolean
	draft: ResumeContent | null
}
