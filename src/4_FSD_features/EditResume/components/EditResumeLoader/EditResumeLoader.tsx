import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Spin } from "antd"

import {
	putResumeMutationOptions,
	useGetResumeQuery,
	usePutResumeMutation
} from "../../api/resume.rtkq"
import styles from "./EditResumeLoader.module.scss"

export const EditResumeLoader = TypedMemo(() => {
	const { isLoading } = useGetResumeQuery()
	const [, { isLoading: isSaving }] = usePutResumeMutation(putResumeMutationOptions)

	return (
		<Spin
			fullscreen={true}
			rootClassName={styles.loader}
			spinning={isLoading || isSaving}
		/>
	)
})
