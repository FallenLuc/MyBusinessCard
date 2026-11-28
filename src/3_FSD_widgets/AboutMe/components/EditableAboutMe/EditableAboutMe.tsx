import type { ResumeContentPatch } from "@features/EditResume"
import { readFormValues, useDraft, useEditResumeActions } from "@features/EditResume"
import { menuItems } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Form, Typography } from "antd"
import { useCallback, useMemo } from "react"

import { AboutParagraphsList } from "./AboutParagraphsList"

const { Title } = Typography

export const EditableAboutMe = TypedMemo(() => {
	const draft = useDraft()
	const { updateDraft } = useEditResumeActions()
	const [form] = Form.useForm<ResumeContentPatch>()

	const initialValues = useMemo(
		() => (draft ? { aboutParagraphs: draft.aboutParagraphs } : undefined),
		[draft]
	)

	const handleValuesChange = useCallback(() => {
		updateDraft(readFormValues(form))
	}, [form, updateDraft])

	return (
		<Flex
			vertical
			gap={"middle"}
			className="section"
			component={"section"}
			id={menuItems.about.key}
		>
			<Title level={2}>{menuItems.about.title}</Title>
			<Form
				form={form}
				layout={"vertical"}
				initialValues={initialValues}
				onValuesChange={handleValuesChange}
			>
				<Form.List name="aboutParagraphs">
					{(fields, operations) => (
						<AboutParagraphsList
							fields={fields}
							operations={operations}
						/>
					)}
				</Form.List>
			</Form>
		</Flex>
	)
})
