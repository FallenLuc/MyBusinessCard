import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex, Form, Input } from "antd"
import { useCallback } from "react"
import type { FormListFieldData } from "antd"

import { ProjectStringList } from "./ProjectStringList"

type ProjectRowProps = {
	field: FormListFieldData
	onRemove: (index: number) => void
}

export const ProjectRow = TypedMemo((props: ProjectRowProps) => {
	const { field, onRemove } = props

	const handleRemove = useCallback(() => onRemove(field.name), [field.name, onRemove])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			<Form.Item
				name={[field.name, "title"]}
				label="Название"
			>
				<Input />
			</Form.Item>
			<Form.Item
				name={[field.name, "link"]}
				label="Ссылка"
			>
				<Input disabled />
			</Form.Item>
			<Form.List name={[field.name, "tasks"]}>
				{(subFields, operations) => (
					<ProjectStringList
						fields={subFields}
						operations={operations}
						addButtonText="Добавить задачу"
						placeholder="Задача"
					/>
				)}
			</Form.List>
			<Form.List name={[field.name, "technologies"]}>
				{(subFields, operations) => (
					<ProjectStringList
						fields={subFields}
						operations={operations}
						addButtonText="Добавить технологию"
						placeholder="Технология"
					/>
				)}
			</Form.List>
			<Flex justify={"flex-end"}>
				<Button
					danger
					type={"text"}
					onClick={handleRemove}
				>
					Удалить проект
				</Button>
			</Flex>
		</Flex>
	)
})
