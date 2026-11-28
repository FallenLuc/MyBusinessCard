import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Spin } from "antd"

import { useGetResumeQuery } from "../../api/resume.rtkq"
import styles from "./EditResumeLoader.module.scss"

export const EditResumeLoader = TypedMemo(() => {
	const { isLoading, isFetching } = useGetResumeQuery()

	return (
		<Spin
			fullscreen={true}
			rootClassName={styles.loader}
			spinning={isLoading || isFetching}
		/>
	)
})
