import type { FormInstance } from "antd"

import type { ResumeContentPatch } from "../types/resumeContent.type"

export const readFormValues = (form: FormInstance<ResumeContentPatch>): ResumeContentPatch =>
	form.getFieldsValue(true)
