import { readFormValues, useDraft, useEditResumeActions } from "@features/EditResume"
import type { ResumeContentPatch } from "@features/EditResume"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Form, Input } from "antd"
import { useCallback, useMemo } from "react"

export const EditableHeader = TypedMemo(() => {
	const draft = useDraft()
	const { updateDraft } = useEditResumeActions()
	const [form] = Form.useForm<ResumeContentPatch>()

	const initialValues = useMemo(
		() =>
			draft ?
				{ headline: draft.headline, name: draft.name, tagline: draft.tagline }
			:	undefined,
		[draft]
	)

	const handleValuesChange = useCallback(() => {
		updateDraft(readFormValues(form))
	}, [form, updateDraft])

	return (
		<Form
			form={form}
			layout={"vertical"}
			initialValues={initialValues}
			onValuesChange={handleValuesChange}
		>
			<Form.Item
				name="headline"
				label="Заголовок"
				rules={[{ required: true, message: "Введите заголовок" }]}
			>
				<Input />
			</Form.Item>
			<Form.Item
				name="name"
				label="Имя"
			>
				<Input />
			</Form.Item>
			<Form.Item
				name="tagline"
				label="Подпись"
			>
				<Input />
			</Form.Item>
		</Form>
	)
})
