import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, message } from "antd"
import classNames from "classnames"
import { useCallback } from "react"

import styles from "./AuthorizationControl.module.scss"

type AuthorizationControlProps = {
	onAuthorized: () => void
}

export const AuthorizationControl = TypedMemo((props: AuthorizationControlProps) => {
	const { onAuthorized } = props

	const [messageApi, contextHolder] = message.useMessage()

	const handleAuthorize = useCallback(() => {
		const password = window.prompt("Введите пароль для редактирования:")

		if (!password) {
			return
		}

		if (password === __AUTH_PASSWORD__) {
			onAuthorized()
		} else {
			messageApi.error("Неверный пароль")
		}
	}, [messageApi, onAuthorized])

	return (
		<>
			{contextHolder}
			<Button
				className={classNames(styles.AuthControl)}
				onClick={handleAuthorize}
			>
				Редактировать
			</Button>
		</>
	)
})
