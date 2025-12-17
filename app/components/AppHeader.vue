<script setup lang="ts">
const pages = computed<{ label: string, to: string }[]>(() => [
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
	<header>
		<div class="container">
			<nav>
				<NuxtLink
					class="home-link"
					to="/"
				>
					<NuxtImg
						src="/brand/512p.png"
						alt="きるらのアイコン"
						width="96px"
						height="96px"
					/>
					KiRura
				</NuxtLink>
				<div class="pages">
					<NuxtLink
						v-for="page in pages"
						:key="page.to"
						:to="page.to"
					>
						{{ page.label }}
					</NuxtLink>
				</div>
			</nav>
		</div>
	</header>
</template>

<style>
	header {
		border: 0 solid var(--colors-border);
		border-bottom-width: 1px;
		padding: 12px 0;

		.container, nav {
			display: flex;
			align-items: center;
			gap: 16px;
		}
	}

	.home-link {
		display: flex;
		align-items: center;
		gap: 8px;

		font-size: 1.2rem;
		font-weight: bolder;
		color: #FFF;
		text-decoration-line: none;

		img {
			width: 2.2rem;
			height: 2.2rem;
			border-radius: 100vmax;
		}
	}

	.pages {
		display: flex;
		align-items: end;
		gap: 8px;

		a {
			padding: 4px;
			color: var(--colors-fg-muted);
			border: 0px solid transparent;
			border-top-width: 2px;
			border-bottom-width: 2px;
			text-decoration-line: none;
			transition-property: color, border;
			transition-duration: 200ms;
		}
		a:hover, a.router-link-active {
			color: var(--colors-orange-fg);
			border-bottom-color: var(--colors-orange-fg);
		}
	}
</style>
