import { rtkBaseApi } from "@api/instances/rtkBase.api"
import { editResumeReducer } from "@features/EditResume"

import type { ReducersMapObject } from "@reduxjs/toolkit"
import { configureStore } from "@reduxjs/toolkit"
import { type mainStateMap } from "./storeTypes/mainState.map"

export function createReduxStore(initialState?: mainStateMap) {
	const rootReducer: ReducersMapObject<mainStateMap> = {
		[rtkBaseApi.reducerPath]: rtkBaseApi.reducer,
		editResume: editResumeReducer
	}

	return configureStore({
		reducer: rootReducer,
		devTools: __IS_DEV__,
		preloadedState: initialState,
		middleware: getDefaultMiddleware => getDefaultMiddleware({}).concat(rtkBaseApi.middleware)
	})
}
