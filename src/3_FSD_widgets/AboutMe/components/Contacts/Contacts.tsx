import { GithubOutlined, MailOutlined, PhoneOutlined, SendOutlined } from "@ant-design/icons"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Typography } from "antd"
import styles from "./Contacts.module.scss"

type ContactsProps = {
	className?: string
}

const { Title, Text } = Typography
export const Contacts = TypedMemo((props: ContactsProps) => {
	const { className } = props

	return (
		<Flex
			vertical
			className={className}
		>
			<Title level={3}>Контакты:</Title>
			<Flex
				gap={"small"}
				vertical
			>
				<a
					href={"tg://resolve?domain=fallenLuc"}
					className={styles.link}
				>
					<SendOutlined className={styles.icon} />
					<Text className={styles.text}>Telegram @fallenLuc +79254102724 </Text>
				</a>
				<a
					href={"tel:+79254102724"}
					className={styles.link}
				>
					<PhoneOutlined
						rotate={90}
						className={styles.icon}
					/>
					<Text className={styles.text}>Телефон +79254102724</Text>
				</a>
				<a
					href={"mailto:fallen.luc.private@meridiansteam.com"}
					className={styles.link}
				>
					<MailOutlined className={styles.icon} />
					<Text className={styles.text}>Почта fallen.luc.private@meridiansteam.com</Text>
				</a>

				<a
					href={"https://github.com/FallenLuc"}
					target="_blank"
					className={styles.link}
					rel="noreferrer"
				>
					<GithubOutlined className={styles.icon} />
					<Text className={styles.text}>GitHub https://github.com/FallenLuc</Text>
				</a>
			</Flex>
		</Flex>
	)
})
