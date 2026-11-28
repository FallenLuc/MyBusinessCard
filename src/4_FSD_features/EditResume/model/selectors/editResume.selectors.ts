import { buildSelector } from "@helpers/buildSelector/buildSelector.helper"

export const [useIsEditing] = buildSelector(state => state.editResume.isEditing)

export const [useDraft] = buildSelector(state => state.editResume.draft)
