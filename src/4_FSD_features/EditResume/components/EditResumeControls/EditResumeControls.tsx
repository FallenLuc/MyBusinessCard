import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, message, Space } from "antd"
import { useCallback } from "react"

import { useSaveResumeMutation } from "../../api/resume.rtkq"
import { useDraft } from "../../model/selectors/editResume.selectors"
import { useEditResumeActions } from "../../model/slices/editResume.slice"

export const EditResumeControls = TypedMemo(() => {
	const draft = useDraft()
	const [saveResume, { isLoading: isSaving }] = useSaveResumeMutation()
	const { exitEdit } = useEditResumeActions()
	const [messageApi, contextHolder] = message.useMessage()

	const handleSave = useCallback(async () => {
		if (!draft) {
			return
		}

		try {
			await saveResume(draft).unwrap()
			exitEdit()
			messageApi.success("Изменения сохранены, деплой запущен")
		} catch {
			messageApi.error("Не удалось сохранить изменения")
		}
	}, [draft, exitEdit, messageApi, saveResume])

	const handleCancel = useCallback(() => {
		exitEdit()
	}, [exitEdit])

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
