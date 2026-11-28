import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Spin } from "antd"

import { useGetResumeQuery } from "../../api/resume.rtkq"
import { useIsSaving } from "../../model/selectors/editResume.selectors"

export const EditResumeLoader = TypedMemo(() => {
	const { isLoading } = useGetResumeQuery()
	const isSaving = useIsSaving()

	return (
		<Spin
			fullscreen={true}
			spinning={isLoading || isSaving}
		/>
	)
})
