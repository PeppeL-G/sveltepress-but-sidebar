import { defaultTheme } from '@sveltepress/theme-default'
import { sveltepress } from '@sveltepress/vite'
import { defineConfig } from 'vite'

const config = defineConfig({
	plugins: [
		sveltepress({
			theme: defaultTheme({
				navbar: [{
					title: `Page A`,
					to: `/page-a`,
				}, {
					title: `Page B`,
					to: `/page-b`,
				}],
				sidebar: {
					'/page-a/': [{
						title: `Page A Sidebar Item`
					}],
					'/page-b/': [{
						title: `Page B Sidebar Item`
					}],
				},
				github: 'https://github.com/Blackman99/sveltepress',
				logo: '/sveltepress.svg',
			}),
			siteConfig: {
				title: 'Sveltepress',
				description: 'A content centered site build tool',
			},
		}),
	],
})

export default config
