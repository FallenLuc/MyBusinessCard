export type WorkItem = {
	position: string
	nameCompany: string
	date: string
	workItems: string[]
}

export type ProjectItem = {
	title: string
	link: string
	tasks: string[]
	technologies: string[]
}

export type EducationItem = {
	title: string
	description: string
}

export type EducationGroup = {
	title: string
	items: EducationItem[]
}

export type ResumeContent = {
	headline: string
	name: string
	tagline: string
	aboutParagraphs: string[]
	competencies: string[]
	works: WorkItem[]
	projects: ProjectItem[]
	education: EducationGroup[]
}

export type ResumeContentPatch = Partial<ResumeContent>
