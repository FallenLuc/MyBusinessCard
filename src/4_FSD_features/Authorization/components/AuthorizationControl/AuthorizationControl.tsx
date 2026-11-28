import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Button, message } from "antd"
import classNames from "classnames"
import { useCallback } from "react"

import { useCheckPasswordMutation } from "../../api/checkPassword.rtkq"
import { useAuthorizationActions } from "../../model/slices/authorization.slice"
import styles from "./AuthorizationControl.module.scss"

type AuthorizationControlProps = {
	onAuthorized: () => void
	disabled?: boolean
}

export const AuthorizationControl = TypedMemo((props: AuthorizationControlProps) => {
	const { onAuthorized, disabled = false } = props

	const { setPassword, clearPassword } = useAuthorizationActions()
	const [checkPassword, { isLoading: isAuthorizing }] = useCheckPasswordMutation()
	const [messageApi, contextHolder] = message.useMessage()

	const handleAuthorize = useCallback(async () => {
		const password = window.prompt("Введите пароль для редактирования:")

		if (!password) {
			return
		}

		setPassword(password)

		try {
			await checkPassword().unwrap()
			onAuthorized()
		} catch {
			clearPassword()
			messageApi.error("Неверный пароль")
		}
	}, [checkPassword, clearPassword, messageApi, onAuthorized, setPassword])

	return (
		<>
			{contextHolder}
			<Button
				className={classNames(styles.AuthControl)}
				disabled={disabled}
				loading={isAuthorizing}
				onClick={handleAuthorize}
			>
				Редактировать
			</Button>
		</>
	)
})
