import { readFormValues, useDraft, useEditResumeActions } from "@features/EditResume"
import type { ResumeContentPatch } from "@features/EditResume"
import { menuItems } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Form, Typography } from "antd"
import { useCallback, useMemo } from "react"

import { WorksList } from "./WorksList"

const { Title } = Typography

export const EditableWorkExperience = TypedMemo(() => {
	const draft = useDraft()
	const { updateDraft } = useEditResumeActions()
	const [form] = Form.useForm<ResumeContentPatch>()

	const initialValues = useMemo(() => (draft ? { works: draft.works } : undefined), [draft])

	const handleValuesChange = useCallback(() => {
		updateDraft(readFormValues(form))
	}, [form, updateDraft])

	return (
		<Flex
			className="section"
			vertical
			component={"section"}
			id={menuItems.work.key}
			gap={"middle"}
		>
			<Title level={2}>Профессиональный опыт</Title>
			<Form
				form={form}
				layout={"vertical"}
				initialValues={initialValues}
				onValuesChange={handleValuesChange}
			>
				<Form.List name="works">
					{(fields, operations) => (
						<WorksList
							fields={fields}
							operations={operations}
						/>
					)}
				</Form.List>
			</Form>
		</Flex>
	)
})
