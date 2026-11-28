import { buildCreateSelector } from "@helpers/buildCreateSelector/buildCreateSelector.helper"
import { buildSelector } from "@helpers/buildSelector/buildSelector.helper"

import { resumeRtkq } from "../../api/resume.rtkq"
import { mergeResumeContent } from "../../helpers/mergeResumeContent.helper"

const selectGetResumeResult = resumeRtkq.endpoints.getResume.select()

export const [useIsEditing, selectIsEditing] = buildSelector(state => state.editResume.isEditing)

export const [useIsSaving, selectIsSaving] = buildSelector(state => state.editResume.isSaving)

export const [useDraft, selectDraft] = buildSelector(state => state.editResume.draft)

export const [useViewContent, selectViewContent] = buildCreateSelector(
	[selectGetResumeResult],
	result => mergeResumeContent(result.data)
)
