<template>
    <div class="h-screen flex items-center justify-center bg-gray-100">
        <div class="p-8 bg-white shadow-lg rounded-lg border border-gray-200">
            <h1 class="text-2xl font-bold mb-4 text-gray-800">Hello from Vue!</h1>
            <p class="text-gray-600">This is an example component running in Laravel + Vue.</p>
        </div>
    </div>
</template>

<script>
    export default {
        mounted() {
            console.log('Example component mounted.')
        }
    }
</script>
