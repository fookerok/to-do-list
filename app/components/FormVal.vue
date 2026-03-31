<template>
<div class="form-wrapper max-w-2xl max-w-full w-full min-[xl]:px-16 p-4 py-8 bg-white rounded-sm shadow-md">
	<h1 class="form-title text-4xl text-center mb-6">To-Do List</h1>
	<h2 class="form-subtitle text-lg text-center mb-6 text-gray-500">Управляйте своими задачами эффективно</h2>
	<form class="flex flex-col gap-4">
		<input id="email" type="email" placeholder="Email" class="w-full p-2 border rounded-sm focus:outline-none" />
		<input id="password" type="password" placeholder="Пароль" class="w-full p-2 border rounded-sm focus:outline-none" />
		<div class="flex items-center">
			<input type="checkbox" id="remember" class="mr-2 cursor-pointer">
			<label for="remember">Запомнить меня</label>
		</div>
		<button type="submit" class="p-2 bg-blue-500 text-white rounded-sm hover:bg-blue-600 transition-colors">
			Войти
		</button>
		<a href="#" class="text-blue-500 hover:text-blue-600">
			Забыли пароль?
		</a>
	</form>
</div>
</template>

<script setup>

</script>

<style lang="scss" scoped>

</style>