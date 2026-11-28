import { rtkBaseApi } from "@api/instances/rtkBase.api"
import {
	GITHUB_BRANCH,
	GITHUB_OWNER,
	GITHUB_REPO,
	GITHUB_SAVE_WORKFLOW_ID
} from "@constants/gitHub.constant"

import type { ResumeContent } from "@entities/Resume"

export const resumeRtkq = rtkBaseApi.injectEndpoints({
	endpoints: build => ({
		saveResume: build.mutation<void, ResumeContent>({
			query: content => ({
				url: `/repos/${GITHUB_OWNER}/${GITHUB_REPO}/actions/workflows/${GITHUB_SAVE_WORKFLOW_ID}/dispatches`,
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					ref: GITHUB_BRANCH,
					inputs: {
						content: JSON.stringify(content)
					}
				})
			})
		})
	})
})

export const { useSaveResumeMutation } = resumeRtkq
