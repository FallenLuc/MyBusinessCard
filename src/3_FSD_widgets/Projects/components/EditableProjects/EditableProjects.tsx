import { readFormValues, useDraft, useEditResumeActions } from "@features/EditResume"
import type { ResumeContentPatch } from "@features/EditResume"
import { menuItems } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Form, Typography } from "antd"
import { useCallback, useMemo } from "react"

import { ProjectsList } from "./ProjectsList"

const { Title } = Typography

export const EditableProjects = TypedMemo(() => {
	const draft = useDraft()
	const { updateDraft } = useEditResumeActions()
	const [form] = Form.useForm<ResumeContentPatch>()

	const initialValues = useMemo(() => (draft ? { projects: draft.projects } : undefined), [draft])

	const handleValuesChange = useCallback(() => {
		updateDraft(readFormValues(form))
	}, [form, updateDraft])

	return (
		<Flex
			component={"section"}
			className="section"
			vertical
			gap={"middle"}
			id={menuItems.projects.key}
		>
			<Title level={2}>Основные учебные Frontend проекты</Title>
			<Form
				form={form}
				layout={"vertical"}
				initialValues={initialValues}
				onValuesChange={handleValuesChange}
			>
				<Form.List name="projects">
					{(fields, operations) => (
						<ProjectsList
							fields={fields}
							operations={operations}
						/>
					)}
				</Form.List>
			</Form>
		</Flex>
	)
})
