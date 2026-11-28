import { rtkBaseApi } from "@api/instances/rtkBase.api"
import { RESUME_API_URL, RESUME_REQUEST_TIMEOUT } from "@constants/resumeApi.constant"

import type { ResumeContent, ResumeContentPatch } from "../types/resumeContent.type"

export const resumeRtkq = rtkBaseApi.injectEndpoints({
	endpoints: build => ({
		getResume: build.query<ResumeContentPatch, void>({
			query: () => ({
				url: `${RESUME_API_URL}/resume`,
				timeout: RESUME_REQUEST_TIMEOUT
			}),
			providesTags: ["Resume"]
		}),
		putResume: build.mutation<void, ResumeContent>({
			query: content => ({
				url: `${RESUME_API_URL}/resume`,
				method: "PUT",
				timeout: RESUME_REQUEST_TIMEOUT,
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(content)
			}),
			invalidatesTags: ["Resume"]
		})
	})
})

export const { useGetResumeQuery, usePutResumeMutation } = resumeRtkq
