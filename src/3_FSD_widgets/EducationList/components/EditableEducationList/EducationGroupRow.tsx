import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex, Form, Input } from "antd"
import { useCallback } from "react"
import type { FormListFieldData } from "antd"

import { EducationItemsList } from "./EducationItemsList"

type EducationGroupRowProps = {
	field: FormListFieldData
	onRemove: (index: number) => void
}

export const EducationGroupRow = TypedMemo((props: EducationGroupRowProps) => {
	const { field, onRemove } = props

	const handleRemove = useCallback(() => onRemove(field.name), [field.name, onRemove])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			<Form.Item
				name={[field.name, "title"]}
				label="Название раздела"
			>
				<Input />
			</Form.Item>
			<Form.List name={[field.name, "items"]}>
				{(subFields, operations) => (
					<EducationItemsList
						fields={subFields}
						operations={operations}
					/>
				)}
			</Form.List>
			<Flex justify={"flex-end"}>
				<Button
					danger
					type={"text"}
					onClick={handleRemove}
				>
					Удалить раздел
				</Button>
			</Flex>
		</Flex>
	)
})
