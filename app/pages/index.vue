<script setup lang="ts">
const moeCounterUniqueName = computed(() => `kirura-website-nuxt${import.meta.dev ? '-dev' : ''}`)
</script>

<template>
	<div>
		<UContainer class="pb-8">
			<div class="flex items-center justify-center py-32">
				<h1 class="text-7xl font-bold leading-tight">
					Hello!<br><span class="text-orange-400 dark:text-orange-300">きるら<br>(7)きるら</span>
				</h1>
			</div>
			<section>
				<h2>Links</h2>
				<p>仮置きですよ</p>
				<code>
					3.7.1<br>
					console.log("一生Google Sans Codeが降りてこない");
				</code>
			</section>
			<section>
				<h2>About</h2>
				<p>しがない多趣味学生</p>
			</section>
		</UContainer>
		<USeparator />
		<UContainer class="py-8">
			<img
				class="mx-auto"
				:src="`https://count.getloli.com/@${moeCounterUniqueName}?name=${moeCounterUniqueName}&darkmode=auto`"
				alt="moe counter"
			>
		</UContainer>
	</div>
</template>
