import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { WorkRow } from "./WorkRow"

type WorksListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const WorksList = TypedMemo((props: WorksListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(
		() => add({ position: "", nameCompany: "", date: "", workItems: [] }),
		[add]
	)

	return (
		<Flex
			vertical
			gap={"large"}
		>
			{fields.map(field => (
				<WorkRow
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
				Добавить место работы
			</Button>
		</Flex>
	)
})
