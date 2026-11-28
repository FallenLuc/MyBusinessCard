import { readFileSync } from "fs"
import { resolve } from "path"

export function loadEnvFile(relativePath: string): void {
	let content: string

	try {
		content = readFileSync(resolve(process.cwd(), relativePath), "utf8")
	} catch {
		return
	}

	for (const rawLine of content.split(/\r?\n/)) {
		const line = rawLine.trim()

		if (!line || line.startsWith("#")) {
			continue
		}

		const eqIndex = line.indexOf("=")

		if (eqIndex === -1) {
			continue
		}

		let key = line.slice(0, eqIndex).trim()
		let value = line.slice(eqIndex + 1).trim()

		if (key.startsWith("export ")) {
			key = key.slice("export ".length).trim()
		}

		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1)
		}

		if (key && process.env[key] === undefined) {
			process.env[key] = value
		}
	}
}
