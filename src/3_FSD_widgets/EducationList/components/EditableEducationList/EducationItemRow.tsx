import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex, Form, Input } from "antd"
import { useCallback } from "react"
import type { FormListFieldData } from "antd"

type EducationItemRowProps = {
	field: FormListFieldData
	onRemove: (index: number) => void
}

export const EducationItemRow = TypedMemo((props: EducationItemRowProps) => {
	const { field, onRemove } = props

	const handleRemove = useCallback(() => onRemove(field.name), [field.name, onRemove])

	return (
		<Flex
			vertical
			gap={"small"}
		>
			<Form.Item
				name={[field.name, "title"]}
				label="Заголовок"
			>
				<Input />
			</Form.Item>
			<Form.Item
				name={[field.name, "description"]}
				label="Описание"
			>
				<Input.TextArea autoSize={{ minRows: 2, maxRows: 6 }} />
			</Form.Item>
			<Flex justify={"flex-end"}>
				<Button
					danger
					type={"text"}
					onClick={handleRemove}
				>
					Удалить
				</Button>
			</Flex>
		</Flex>
	)
})
