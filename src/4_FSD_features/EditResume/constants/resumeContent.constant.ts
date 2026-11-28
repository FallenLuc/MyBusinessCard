import type { ResumeContent } from "../types/resumeContent.type"

export const RESUME_CONTENT_KEYS = {
	headline: "headline",
	name: "name",
	tagline: "tagline",
	aboutParagraphs: "aboutParagraphs",
	competencies: "competencies",
	works: "works",
	projects: "projects",
	education: "education"
} as const

export type ResumeContentKey = keyof typeof RESUME_CONTENT_KEYS

export const DEFAULT_RESUME_CONTENT: ResumeContent = {
	headline: "Middle Frontend разработчик",
	name: "Никита Кувашов",
	tagline: "React · TypeScript · Redux Toolkit · FSD",
	aboutParagraphs: [
		"Frontend-инженер с 2 годами коммерческого опыта и любовью к архитектуре. Стек: React + TypeScript, Redux Toolkit, RTK Query, Feature-Sliced Design.",
		"Строю переиспользуемые UI-киты и универсальные процессы (валидация, отслеживание изменений), рефакторю легаси, покрываю код тестами. Умею работать с LLM и интегрировать их в проекты."
	],
	competencies: [
		"React, TypeScript, Redux Toolkit, RTK Query",
		"Архитектура приложений (Feature-Sliced Design)",
		"Unit-тестирование (Jest, RTL), скриншотные тесты (Storybook, Chromatic)",
		"CI/CD (Jenkins, Docker), Vite, Webpack",
		"Мониторинг (Grafana, GlitchTip)",
		"Автоматический линтинг (ESLint, Stylelint, Prettier, Husky)",
		"Менторство junior-разработчиков, код-ревью",
		"Проектирование доменных сущностей совместно с бэкендом",
		"Python (backend-фичи), JavaScript (API-интеграции)",
		"Agile, Jira, планирование спринтов"
	],
	works: [
		{
			position: "Frontend-разработчик",
			nameCompany: "Noxer",
			date: "10.2024 – настоящее время",
			workItems: [
				"Спроектировал и в одиночку реализовал фронтенд админ-панели (50+ форм, разграничение доступа по ролям) на React + TypeScript по архитектуре Feature-Sliced Design",
				"Разработал переиспользуемый UI-кит из 30+ компонентов — единый визуальный язык и фундамент для всех форм продукта",
				"Создал универсальный движок валидации: типизированный, на любое число полей, с триггерами change/blur/submit — переиспользуется во всех формах без дублирования логики",
				"Реализовал систему отслеживания изменений (Change Tracker) на хеш-диффинге — исключил рассинхрон данных и лишние сабмиты при редактировании",
				"Связка FSD + UI-кит + валидация + Change Tracker сократила добавление новой формы с нескольких дней до одного вечера",
				"Отрефакторил ~70% легаси-кода и перевёл проект на FSD; слой API — на RTK Query (единый кэш, инвалидация, унификация запросов)",
				"Оптимизировал большие списки: виртуализация (virtua) + пагинация на 100+ элементов без просадок рендера",
				"Довёл до 100% покрытия юнит-тестами UI-кит и общие helpers (Jest + React Testing Library)",
				"Настроил инфраструктуру и автоконтроль качества: Vite, ESLint, Stylelint, Prettier, Husky; участвовал в CI/CD (Jenkins, Docker) и мониторинге (Grafana, GlitchTip)",
				"Менторил двух junior-разработчиков (код-ревью, разбор PR), вёл планирование и оценку задач в Jira, проектировал доменные сущности совместно с бэкендом"
			]
		},
		{
			position: "Ведущий разработчик, Разработка сценариев для роботов",
			nameCompany: "Т-Банк",
			date: "04.2023 – настоящее время",
			workItems: [
				"Развивал голосового и чат-бота для инвестиций в продуктовой команде, совмещая роли разработчика сценариев, prompt-инженера и backend-разработчика",
				"Внедрил LLM в 50%+ бота (50+ сценариев, в т.ч. сквозные процессы) — поднял конверсию в автоматизацию с 3% до 30% за год",
				"Проектировал и писал диалоговые сценарии с нуля; промптировал и дорабатывал LLM-блоки под продуктовые задачи",
				"Разрабатывал backend-фичи бота на Python; связывал внутренние системы с API на JavaScript",
				"Запускал A/B-тесты гипотез, анализировал продуктовые метрики, защищал и продвигал свои решения в команде",
				"Вёл техническую документацию, проводил тех-микрофоны; работал в Agile (Jira): daily, спринты, планирования, кросс-командные проекты"
			]
		}
	],
	projects: [
		{
			title: "Диплом Нетология: « Ресурс для оформления ЖД билетов »",
			link: "https://github.com/FallenLuc/RailwayTicketBookingSystem",
			tasks: [
				"Реализовал многошаговую форму оформления билета с валидацией полей и сохранением состояния между шагами (React + RTK Query)",
				"Сделал поиск и фильтрацию билетов с управлением состоянием через Redux Toolkit",
				"Покрыл ключевые сценарии юнит-тестами (Jest)",
				"Настроил CI на GitHub Actions: автолинтинг (ESLint, Stylelint) и прогон тестов на каждый PR"
			],
			technologies: [
				"React",
				"TypeScript",
				"Redux",
				"RTK Query",
				"работа с API",
				"Jest",
				"Webpack",
				"Git",
				"ESLint",
				"Stylelint",
				"GitHub Actions"
			]
		},
		{
			title: "Платформа для блогинга",
			link: "https://github.com/FallenLuc/Advanced-Frontend-Project",
			tasks: [
				"Реализовал авторизацию, регистрацию и личный кабинет с редактированием профиля",
				"Собрал ленту статей с поиском, комментариями и рейтингом",
				"Добавил мультиязычность (i18next) и переключение светлой/тёмной тем",
				"Поднял собственный сервер на Node.js для работы с данными",
				"Покрыл логику юнит-тестами (Jest), настроил CI на GitHub Actions"
			],
			technologies: [
				"React",
				"TypeScript",
				"Redux",
				"RTK Query",
				"работа с API",
				"Jest",
				"Webpack",
				"i18next",
				"Git",
				"ESLint",
				"Stylelint",
				"GitHub Actions"
			]
		}
	],
	education: [
		{
			title: "Курсы, тренинги:",
			items: [
				{
					title: "2022-2024 Нетология",
					description: "Frontend разработчик с нуля до middle"
				},
				{ title: "2024 Продвинутый Frontend", description: "Курс от автора Ulbi TV" },
				{ title: "2024 Typescript", description: "Result School" },
				{ title: "2021-2022 Java Script", description: "курсы с Udemy" },
				{ title: "2021 От 0 до 1", description: "Курс по верстке" }
			]
		},
		{
			title: "Основное образование:",
			items: [
				{
					title: "2016-2019 МТУ Москва (бывш МИРЭА)",
					description: "«Информационные системы и технологии» - бакалавр (неоконченное)"
				}
			]
		},
		{
			title: "Дополнительная информация:",
			items: [
				{
					title: "Иностранный язык",
					description:
						"Английский язык (B1 — Intermediate), использую и читаю документацию на английском."
				}
			]
		}
	]
}
