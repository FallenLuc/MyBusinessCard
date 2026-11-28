import type { rtkBaseApi } from "@api/instances/rtkBase.api"
import type { authorizationStateMap } from "@features/Authorization"
import type { editResumeStateMap } from "@features/EditResume"

export type mainStateMap = {
	authorization: authorizationStateMap
	editResume: editResumeStateMap
	[rtkBaseApi.reducerPath]: ReturnType<typeof rtkBaseApi.reducer>
}
