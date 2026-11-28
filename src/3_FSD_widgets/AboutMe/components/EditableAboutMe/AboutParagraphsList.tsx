import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, Flex } from "antd"
import { useCallback } from "react"
import type { FormListFieldData, FormListOperation } from "antd"

import { AboutParagraphRow } from "./AboutParagraphRow"

type AboutParagraphsListProps = {
	fields: FormListFieldData[]
	operations: FormListOperation
}

export const AboutParagraphsList = TypedMemo((props: AboutParagraphsListProps) => {
	const { fields, operations } = props
	const { add, remove } = operations

	const handleAdd = useCallback(() => add(""), [add])

	return (
		<Flex
			vertical
			gap={"middle"}
		>
			{fields.map(field => (
				<AboutParagraphRow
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
				Добавить абзац
			</Button>
		</Flex>
	)
})
