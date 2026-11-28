import { rtkBaseApi } from "@api/instances/rtkBase.api"
import { RESUME_API_URL, RESUME_REQUEST_TIMEOUT } from "@constants/resumeApi.constant"

const checkPasswordRtkq = rtkBaseApi.injectEndpoints({
	endpoints: build => ({
		checkPassword: build.mutation<void, void>({
			query: () => ({
				url: `${RESUME_API_URL}/check`,
				method: "POST",
				timeout: RESUME_REQUEST_TIMEOUT
			})
		})
	})
})

export const { useCheckPasswordMutation } = checkPasswordRtkq
