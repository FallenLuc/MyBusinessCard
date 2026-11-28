import { ACCENT_COLOR } from "@constants/colors.constant"
import { MainPage } from "@pages/MainPage"
import { StoreProvider } from "@providers/StoreProvider"
import { ConfigProvider } from "antd"
import { memo, useMemo } from "react"

const App = memo(() => {
	const theme = useMemo(
		() => ({
			token: {
				colorPrimary: ACCENT_COLOR
			}
		}),
		[]
	)

	return (
		<StoreProvider>
			<div className={"app"}>
				<ConfigProvider theme={theme}>
					<MainPage />
				</ConfigProvider>
			</div>
		</StoreProvider>
	)
})

export default App
