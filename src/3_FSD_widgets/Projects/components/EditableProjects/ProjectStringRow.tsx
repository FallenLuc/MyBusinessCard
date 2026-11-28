import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex, Form, Input } from "antd"
import { useCallback } from "react"
import type { FormListFieldData } from "antd"

type ProjectStringRowProps = {
	field: FormListFieldData
	onRemove: (index: number) => void
	placeholder: string
}

export const ProjectStringRow = TypedMemo((props: ProjectStringRowProps) => {
	const { field, onRemove, placeholder } = props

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
				<Input placeholder={placeholder} />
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
