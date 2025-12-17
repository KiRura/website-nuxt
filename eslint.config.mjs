// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import stylistic from '@stylistic/eslint-plugin'
import css from '@eslint/css'

export default withNuxt(
	stylistic.configs.customize({
		indent: 'tab',
	}),
	{
		plugins: {
			css,
		},
	},
)
