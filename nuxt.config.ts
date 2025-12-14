// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		'@nuxt/eslint',
		'@nuxt/ui',
		'@nuxt/image',
		'@nuxt/fonts',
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
	fonts: {
		priority: ['google', 'local'],
	},
})
