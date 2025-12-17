// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/eslint',
		'@nuxt/image',
	],
	devtools: { enabled: true },
	app: {
		head: {
			title: 'きるら',
			htmlAttrs: {
				lang: 'ja',
			},
			link: [
				{ rel: 'icon', href: '/brand/rounded/favicon.ico' },
				{ rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				{ rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
				{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Google+Sans+Code:ital,wght@0,300..800;1,300..800&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=M+PLUS+1+Code:wght@100..700&family=Noto+Sans+JP:wght@100..900&display=swap' },
			],
		},
	},
	css: ['~/assets/css/main.css'],
	compatibilityDate: '2025-07-15',
	nitro: {
		preset: 'node-server',
	},
	eslint: {
		config: {
			stylistic: {
				indent: 'tab',
			},
		},
	},
})
