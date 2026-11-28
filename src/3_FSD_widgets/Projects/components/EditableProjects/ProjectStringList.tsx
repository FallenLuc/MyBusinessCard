import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { ProjectStringRow } from "./ProjectStringRow"

type ProjectStringListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
	addButtonText: string
	placeholder: string
}

export const ProjectStringList = TypedMemo((props: ProjectStringListProps) => {
	const { fields, operations, addButtonText, placeholder } = props
	const { add, remove } = operations

	const handleAdd = useCallback(() => add(""), [add])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			{fields.map(field => (
				<ProjectStringRow
					key={field.key}
					field={field}
					onRemove={remove}
					placeholder={placeholder}
				/>
			))}
			<Button
				type={"dashed"}
				block
				onClick={handleAdd}
			>
				{addButtonText}
			</Button>
		</Flex>
	)
})
