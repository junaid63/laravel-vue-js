<template>
    <footer class="bg-gray-800 text-white mt-auto">
        <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <p class="text-center text-sm">
                &copy; {{ new Date().getFullYear() }} My Laravel + Vue App. All rights reserved.
            </p>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'Footer'
}
</script>
