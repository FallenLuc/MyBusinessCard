import { readFormValues, useDraft, useEditResumeActions } from "@features/EditResume"
import type { ResumeContentPatch } from "@features/EditResume"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Form, Typography } from "antd"
import { useCallback, useMemo } from "react"

import { CompetenciesList } from "./CompetenciesList"

const { Title } = Typography

export const EditableCompetencies = TypedMemo(() => {
	const draft = useDraft()
	const { updateDraft } = useEditResumeActions()
	const [form] = Form.useForm<ResumeContentPatch>()

	const initialValues = useMemo(
		() => (draft ? { competencies: draft.competencies } : undefined),
		[draft]
	)

	const handleValuesChange = useCallback(() => {
		updateDraft(readFormValues(form))
	}, [form, updateDraft])

	return (
		<Flex vertical>
			<Title level={3}>Ключевые компетенции</Title>
			<Form
				form={form}
				layout={"vertical"}
				initialValues={initialValues}
				onValuesChange={handleValuesChange}
			>
				<Form.List name="competencies">
					{(fields, operations) => (
						<CompetenciesList
							fields={fields}
							operations={operations}
						/>
					)}
				</Form.List>
			</Form>
		</Flex>
	)
})
