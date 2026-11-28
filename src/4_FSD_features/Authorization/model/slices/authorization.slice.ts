import { buildSlice } from "@helpers/buildSlice/buildSlice.helper"
import type { PayloadAction } from "@reduxjs/toolkit"

import type { authorizationStateMap } from "../storeTypes/authorizationState.map"

const initialState: authorizationStateMap = {
	password: null
}

export const { reducer: authorizationReducer, useActions: useAuthorizationActions } = buildSlice({
	name: "authorization",
	initialState,
	reducers: {
		setPassword: (state, action: PayloadAction<string>) => {
			state.password = action.payload
		},
		clearPassword: state => {
			state.password = null
		}
	}
})
