<template>
    <header class="bg-white shadow">
        <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 class="text-3xl font-bold text-gray-900">
                My App
            </h1>
            <nav>
                <router-link :to="{ name: 'home' }" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Home</router-link>
                <router-link :to="{ name: 'about' }" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">About</router-link>
                <router-link :to="{ name: 'contact' }" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Contact</router-link>
                <router-link :to="{ name: 'services' }" class="text-gray-500 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Manage Services</router-link>
            </nav>
        </div>
    </header>
</template>

<script>
export default {
    name: 'Header'
}
</script>
