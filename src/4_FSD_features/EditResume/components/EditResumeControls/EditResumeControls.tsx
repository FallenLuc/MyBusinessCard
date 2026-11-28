import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, message, Space } from "antd"
import { useCallback } from "react"

import {
	putResumeMutationOptions,
	useGetResumeQuery,
	usePutResumeMutation
} from "../../api/resume.rtkq"
import { useDraft } from "../../model/selectors/editResume.selectors"
import { useEditResumeActions } from "../../model/slices/editResume.slice"

type EditResumeControlsProps = {
	onResetAuthorization: () => void
}

export const EditResumeControls = TypedMemo((props: EditResumeControlsProps) => {
	const { onResetAuthorization } = props

	const draft = useDraft()
	const { isError } = useGetResumeQuery()
	const [putResume, { isLoading: isSaving }] = usePutResumeMutation(putResumeMutationOptions)
	const { exitEdit } = useEditResumeActions()
	const [messageApi, contextHolder] = message.useMessage()

	const handleSave = useCallback(async () => {
		if (isError) {
			messageApi.error("Не удалось загрузить данные резюме")
			return
		}

		if (!draft) {
			return
		}

		try {
			await putResume(draft).unwrap()
			onResetAuthorization()
			exitEdit()
			messageApi.success("Изменения сохранены")
		} catch {
			messageApi.error("Не удалось сохранить изменения")
		}
	}, [draft, exitEdit, isError, messageApi, onResetAuthorization, putResume])

	const handleCancel = useCallback(() => {
		onResetAuthorization()
		exitEdit()
	}, [exitEdit, onResetAuthorization])

	return (
		<>
			{contextHolder}
			<Space>
				<Button
					type={"primary"}
					loading={isSaving}
					onClick={handleSave}
				>
					Сохранить
				</Button>
				<Button
					disabled={isSaving}
					onClick={handleCancel}
				>
					Отменить
				</Button>
			</Space>
		</>
	)
})
