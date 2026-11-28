import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Spin } from "antd"

import { useGetResumeQuery } from "../../api/resume.rtkq"
import { useIsSaving } from "../../model/selectors/editResume.selectors"
import styles from "./EditResumeLoader.module.scss"

export const EditResumeLoader = TypedMemo(() => {
	const { isLoading } = useGetResumeQuery()
	const isSaving = useIsSaving()

	return (
		<Spin
			fullscreen={true}
			rootClassName={styles.loader}
			spinning={isLoading || isSaving}
		/>
	)
})
