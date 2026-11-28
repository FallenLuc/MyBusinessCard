import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex, Form, Input } from "antd"
import { useCallback } from "react"
import type { FormListFieldData } from "antd"

import { WorkItemsList } from "./WorkItemsList"

type WorkRowProps = {
	field: FormListFieldData
	onRemove: (index: number) => void
}

export const WorkRow = TypedMemo((props: WorkRowProps) => {
	const { field, onRemove } = props

	const handleRemove = useCallback(() => onRemove(field.name), [field.name, onRemove])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			<Form.Item
				name={[field.name, "position"]}
				label="Должность"
			>
				<Input />
			</Form.Item>
			<Form.Item
				name={[field.name, "nameCompany"]}
				label="Компания"
			>
				<Input />
			</Form.Item>
			<Form.Item
				name={[field.name, "date"]}
				label="Период"
			>
				<Input />
			</Form.Item>
			<Form.List name={[field.name, "workItems"]}>
				{(subFields, operations) => (
					<WorkItemsList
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
					Удалить место работы
				</Button>
			</Flex>
		</Flex>
	)
})
