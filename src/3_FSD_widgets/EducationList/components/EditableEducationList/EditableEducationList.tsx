import type { ResumeContentPatch } from "@features/EditResume"
import { readFormValues, useDraft, useEditResumeActions } from "@features/EditResume"
import { menuItems } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Form, Typography } from "antd"
import { useCallback, useMemo } from "react"

import { EducationGroupsList } from "./EducationGroupsList"

const { Title } = Typography

export const EditableEducationList = TypedMemo(() => {
	const draft = useDraft()
	const { updateDraft } = useEditResumeActions()
	const [form] = Form.useForm<ResumeContentPatch>()

	const initialValues = useMemo(
		() => (draft ? { education: draft.education } : undefined),
		[draft]
	)

	const handleValuesChange = useCallback(() => {
		updateDraft(readFormValues(form))
	}, [form, updateDraft])

	return (
		<Flex
			className="section"
			vertical
			id={menuItems.education.key}
			component={"section"}
			gap={"middle"}
		>
			<Title level={2}>Образование</Title>
			<Form
				form={form}
				layout={"vertical"}
				initialValues={initialValues}
				onValuesChange={handleValuesChange}
			>
				<Form.List name="education">
					{(fields, operations) => (
						<EducationGroupsList
							fields={fields}
							operations={operations}
						/>
					)}
				</Form.List>
			</Form>
		</Flex>
	)
})
