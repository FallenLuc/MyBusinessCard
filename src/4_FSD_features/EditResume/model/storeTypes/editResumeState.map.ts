import type { ResumeContent } from "../../types/resumeContent.type"

export type editResumeStateMap = {
	isEditing: boolean
	isSaving: boolean
	draft: ResumeContent | null
}
