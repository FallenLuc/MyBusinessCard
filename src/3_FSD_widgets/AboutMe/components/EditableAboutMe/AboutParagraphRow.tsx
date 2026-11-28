import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex, Form, Input } from "antd"
import { useCallback } from "react"
import type { FormListFieldData } from "antd"

type AboutParagraphRowProps = {
	field: FormListFieldData
	onRemove: (index: number) => void
}

export const AboutParagraphRow = TypedMemo((props: AboutParagraphRowProps) => {
	const { field, onRemove } = props

	const handleRemove = useCallback(() => onRemove(field.name), [field.name, onRemove])

	return (
		<Flex
			vertical
			gap={"small"}
		>
			<Form.Item
				name={field.name}
				noStyle
			>
				<Input.TextArea
					autoSize={{ minRows: 2, maxRows: 8 }}
					placeholder="Абзац"
				/>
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
