import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { ProjectRow } from "./ProjectRow"

type ProjectsListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const ProjectsList = TypedMemo((props: ProjectsListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(
		() => add({ title: "", link: "", tasks: [], technologies: [] }),
		[add]
	)

	return (
		<Flex
			vertical
			gap={"large"}
		>
			{fields.map(field => (
				<ProjectRow
					key={field.key}
					field={field}
					onRemove={remove}
				/>
			))}
			<Button
				type={"dashed"}
				block
				onClick={handleAdd}
			>
				Добавить проект
			</Button>
		</Flex>
	)
})
