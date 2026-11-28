import { checkIconUrl } from "@assets/index"
import { useViewContent } from "@features/EditResume"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Avatar, Flex, List, Typography } from "antd"
import styles from "./Competencies.module.scss"

const { Title } = Typography
const { Item } = List

export const Competencies = TypedMemo(() => {
	const viewContent = useViewContent()

	return (
		<Flex vertical>
			<Title level={3}>{"Ключевые компетенции"}</Title>
			<List>
				{viewContent.competencies.map((item, i) => (
					<Item key={i}>
						<Item.Meta
							className={styles.item}
							title={item}
							avatar={<Avatar src={checkIconUrl} />}
						/>
					</Item>
				))}
			</List>
		</Flex>
	)
})
