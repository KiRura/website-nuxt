<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const pages = computed<NavigationMenuItem[]>(() => [
	{
		label: '呟き',
		to: '/posts',
	},
	{
		label: 'License',
		to: '/license',
	},
])
</script>

<template>
	<UHeader>
		<template #title>
			<div class="flex items-center gap-2">
				<UAvatar
					src="/brand/512p.png"
					alt="きるらのアイコン"
				/>
				KiRura
			</div>
		</template>
		<UNavigationMenu :items="pages" />
		<template #right>
			<UTooltip text="cursor: pointerが効かなくて笑う">
				<UColorModeButton class="cursor-pointer" />
			</UTooltip>
		</template>
	</UHeader>
</template>
