import { AuthorizationControl, useAuthorizationActions } from "@features/Authorization"
import {
	EditResumeControls,
	useEditResumeActions,
	useGetResumeQuery,
	useIsEditing,
	useViewContent
} from "@features/EditResume"
import { Menu } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Typography } from "antd"
import classNames from "classnames"
import { useCallback } from "react"
import styles from "./Header.module.scss"

type HeaderProps = {
	className?: string
}

const { Title, Text } = Typography

export const Header = TypedMemo((props: HeaderProps) => {
	const { className } = props

	const isEditing = useIsEditing()
	const viewContent = useViewContent()
	const { isError } = useGetResumeQuery()

	const { startEdit } = useEditResumeActions()
	const { clearPassword } = useAuthorizationActions()

	const handleAuthorized = useCallback(() => {
		startEdit(viewContent)
	}, [startEdit, viewContent])

	const handleResetAuthorization = useCallback(() => {
		clearPassword()
	}, [clearPassword])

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
				<Title
					level={1}
					className={styles.title}
				>
					Middle Frontend разработчик
				</Title>
				<Text type={"secondary"}>Никита Кувашов</Text>
				<Text italic>React · TypeScript · Redux Toolkit · FSD</Text>
			</Flex>
			<Menu />
			<div className={styles.editResume}>
				{isEditing ?
					<EditResumeControls onResetAuthorization={handleResetAuthorization} />
				:	<AuthorizationControl
						disabled={isError}
						onAuthorized={handleAuthorized}
					/>
				}
			</div>
		</Flex>
	)
})
