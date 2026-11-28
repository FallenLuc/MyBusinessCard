import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { EducationItemRow } from "./EducationItemRow"

type EducationItemsListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const EducationItemsList = TypedMemo((props: EducationItemsListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(() => add({ title: "", description: "" }), [add])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			{fields.map(field => (
				<EducationItemRow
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
				Добавить пункт
			</Button>
		</Flex>
	)
})
