import type { rtkBaseApi } from "@api/instances/rtkBase.api"
import type { editResumeStateMap } from "@features/EditResume"

export type mainStateMap = {
	editResume: editResumeStateMap
	[rtkBaseApi.reducerPath]: ReturnType<typeof rtkBaseApi.reducer>
}
