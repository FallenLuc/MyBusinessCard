import { buildSlice } from "@helpers/buildSlice/buildSlice.helper"
import type { PayloadAction } from "@reduxjs/toolkit"

import type { editResumeStateMap } from "../storeTypes/editResumeState.map"
import type { ResumeContent, ResumeContentPatch } from "../../types/resumeContent.type"

const initialState: editResumeStateMap = {
	isEditing: false,
	isSaving: false,
	draft: null
}

export const { reducer: editResumeReducer, useActions: useEditResumeActions } = buildSlice({
	name: "editResume",
	initialState,
	reducers: {
		startEdit: (state, action: PayloadAction<ResumeContent>) => {
			state.draft = action.payload
			state.isEditing = true
		},
		updateDraft: (state, action: PayloadAction<ResumeContentPatch>) => {
			if (state.draft) {
				state.draft = { ...state.draft, ...action.payload }
			}
		},
		setSaving: (state, action: PayloadAction<boolean>) => {
			state.isSaving = action.payload
		},
		exitEdit: state => {
			state.draft = null
			state.isEditing = false
		}
	}
})
