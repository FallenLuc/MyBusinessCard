import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const rtkBaseApi = createApi({
	reducerPath: "rtkBaseApi",
	baseQuery: fetchBaseQuery({
		baseUrl: "https://api.github.com",
		prepareHeaders: headers => {
			headers.set("Authorization", `Bearer ${__DEPLOY_TOKEN__}`)
			headers.set("Accept", "application/vnd.github+json")
			headers.set("X-GitHub-Api-Version", "2022-11-28")
			return headers
		}
	}),
	endpoints: () => ({})
})
