<script setup lang="ts">
const moeCounterUniqueName = computed(() => `kirura-website-nuxt${import.meta.dev ? '-dev' : ''}`)
</script>

<template>
	<div>
		<div class="container main">
			<div class="top-greeting-wrapper">
				<h1 class="top-greeting">
					Hello!,<br><span>きるら,<br>(7)KiRura,</span>
				</h1>
			</div>
			<section>
				<h2>Links</h2>
				<p>仮置きですよ</p>
			</section>
			<section>
				<h2>About</h2>
				<p>しがない多趣味学生</p>
			</section>
		</div>
		<div class="container footer">
			<img
				class="mx-auto"
				:src="`https://count.getloli.com/@${moeCounterUniqueName}?name=${moeCounterUniqueName}&darkmode=auto`"
				alt="moe counter"
			>
		</div>
	</div>
</template>

<style>
	.container.footer {
		display: flex;
		justify-content: center;
		padding-bottom: 32px;
	}

	.top-greeting-wrapper {
		display: flex;
		height: 80vh;
		align-items: center;
		justify-content: center;
	}

	.top-greeting {
		font-size: 4rem;
		font-family: "Google Sans Code", "Noto Sans JP", sans-serif;
		line-height: 150%;

		span {
			color: var(--colors-orange-fg);
		}
	}
</style>
