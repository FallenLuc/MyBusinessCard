import type { FormInstance } from "antd"

import type { ResumeContentPatch } from "@entities/Resume"

export const readFormValues = (form: FormInstance<ResumeContentPatch>): ResumeContentPatch =>
	form.getFieldsValue(true)
