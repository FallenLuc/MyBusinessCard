import { AuthorizationControl } from "@features/Authorization"
import { EditResumeControls, useEditResumeActions, useIsEditing } from "@features/EditResume"
import { Menu } from "@features/Menu"
import { RESUME_CONTENT } from "@entities/Resume"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Typography } from "antd"
import classNames from "classnames"
import { useCallback } from "react"
import { EditableHeader } from "../EditableHeader/EditableHeader"
import styles from "./Header.module.scss"

type HeaderProps = {
	className?: string
}

const { Title, Text } = Typography

export const Header = TypedMemo((props: HeaderProps) => {
	const { className } = props

	const isEditing = useIsEditing()

	const { startEdit } = useEditResumeActions()

	const handleAuthorized = useCallback(() => {
		startEdit(RESUME_CONTENT)
	}, [startEdit])

	return (
		<Flex
			className={classNames(styles.Header, className)}
			vertical={false}
			align={"center"}
			wrap={"wrap"}
			gap={"middle"}
			justify={"space-between"}
			component={"header"}
		>
			<Flex
				vertical={true}
				gap={"small"}
			>
				{isEditing ?
					<EditableHeader />
				:	<>
						<Title
							level={1}
							className={styles.title}
						>
							{RESUME_CONTENT.headline}
						</Title>
						<Text type={"secondary"}>{RESUME_CONTENT.name}</Text>
						<Text italic>{RESUME_CONTENT.tagline}</Text>
					</>
				}
			</Flex>
			<Menu />
			<div className={classNames(styles.editResume)}>
				{isEditing ?
					<EditResumeControls />
				:	<AuthorizationControl onAuthorized={handleAuthorized} />}
			</div>
		</Flex>
	)
})
