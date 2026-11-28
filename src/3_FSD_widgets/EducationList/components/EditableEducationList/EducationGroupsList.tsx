import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { EducationGroupRow } from "./EducationGroupRow"

type EducationGroupsListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const EducationGroupsList = TypedMemo((props: EducationGroupsListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(() => add({ title: "", items: [] }), [add])

	return (
		<Flex
			vertical
			gap={"large"}
		>
			{fields.map(field => (
				<EducationGroupRow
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
				Добавить раздел
			</Button>
		</Flex>
	)
})
