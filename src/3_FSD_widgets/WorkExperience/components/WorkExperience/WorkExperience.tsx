import { noxerIconUrl, tBankIconUrl } from "@assets/index"
import { WorkDetailedCard } from "@entities/Work"
import type { dataWorkType } from "@entities/Work"
import { useViewContent } from "@features/EditResume"
import { menuItems } from "@features/Menu"
import { TypedMemo } from "@sharedProviders/TypedMemo"
import { Flex, Typography } from "antd"
import classNames from "classnames"
import { useMemo } from "react"

type WorkExperienceProps = {
	className?: string
}

const { Title } = Typography

const companyIcons: Record<string, string> = {
	Noxer: noxerIconUrl,
	"Т-Банк": tBankIconUrl
}

export const WorkExperience = TypedMemo((props: WorkExperienceProps) => {
	const { className } = props
	const viewContent = useViewContent()

	const works = useMemo(
		() =>
			viewContent.works.map<dataWorkType>(item => ({
				...item,
				iconCompany: companyIcons[item.nameCompany] ?? ""
			})),
		[viewContent.works]
	)

	return (
		<Flex
			className={classNames(className, "section")}
			vertical={true}
			component={"section"}
			id={menuItems.work.key}
		>
			<Title level={2}>Профессиональный опыт</Title>
			<Flex
				vertical
				gap={"large"}
			>
				{works.map((itemWr, i) => (
					<WorkDetailedCard
						key={i}
						card={itemWr}
					/>
				))}
			</Flex>
		</Flex>
	)
})
