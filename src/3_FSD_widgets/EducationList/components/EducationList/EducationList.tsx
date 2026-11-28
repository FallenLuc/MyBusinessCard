import { ReadOutlined } from "@ant-design/icons"
import { type dataEducation } from "@entities/Education"
import { RESUME_CONTENT } from "@entities/Resume"
import { useIsEditing } from "@features/EditResume"
import { menuItems } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, List, Typography } from "antd"
import classNames from "classnames"
import { type ReactNode, useCallback } from "react"
import { EditableEducationList } from "../EditableEducationList/EditableEducationList"
import styles from "./EducationList.module.scss"

type EducationListProps = {
	className?: string
}

const { Title } = Typography

export const EducationList = TypedMemo((props: EducationListProps) => {
	const { className } = props
	const viewContent = RESUME_CONTENT
	const isEditing = useIsEditing()

	const renderFunction: (item: dataEducation) => ReactNode = useCallback(
		item => (
			<List.Item>
				<List.Item.Meta
					avatar={<ReadOutlined className={styles.icon} />}
					title={item.title}
					description={item.description}
				/>
			</List.Item>
		),
		[]
	)

	if (isEditing) {
		return <EditableEducationList />
	}

	return (
		<Flex
			className={classNames(className, "section")}
			vertical
			id={menuItems.education.key}
			component={"section"}
			gap={"middle"}
		>
			<Title level={2}>Образование</Title>

			{viewContent.education.map((group, i) => (
				<Flex
					vertical
					key={i}
				>
					<Title level={3}>{group.title}</Title>

					<List
						bordered
						dataSource={group.items}
						renderItem={renderFunction}
					/>
				</Flex>
			))}
		</Flex>
	)
})
