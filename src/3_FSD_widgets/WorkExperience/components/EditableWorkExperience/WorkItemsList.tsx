import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { WorkItemRow } from "./WorkItemRow"

type WorkItemsListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const WorkItemsList = TypedMemo((props: WorkItemsListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(() => add(""), [add])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			{fields.map(field => (
				<WorkItemRow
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
				Добавить обязанность
			</Button>
		</Flex>
	)
})
