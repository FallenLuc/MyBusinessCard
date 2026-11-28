import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

import type { mainStateMap } from "@store/storeTypes/mainState.map"

export const rtkBaseApi = createApi({
	reducerPath: "rtkBaseApi",
	baseQuery: fetchBaseQuery({
		baseUrl: __API_URL__,
		prepareHeaders: (headers, { getState }) => {
			const state = getState() as mainStateMap
			const { password } = state.authorization

			if (password) {
				headers.set("Authorization", `Bearer ${password}`)
			}

			return headers
		}
	}),
	tagTypes: ["Resume"],
	endpoints: () => ({})
})
