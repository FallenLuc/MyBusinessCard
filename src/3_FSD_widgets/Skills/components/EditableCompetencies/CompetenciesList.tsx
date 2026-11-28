import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { CompetencyRow } from "./CompetencyRow"

type CompetenciesListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const CompetenciesList = TypedMemo((props: CompetenciesListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(() => add(""), [add])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			{fields.map(field => (
				<CompetencyRow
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
				Добавить компетенцию
			</Button>
		</Flex>
	)
})
