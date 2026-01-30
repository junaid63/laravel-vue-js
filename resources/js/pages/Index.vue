<template>
    <MasterLayout>
        <div class="px-4 py-6 sm:px-0">
            <div class="mb-8 relative rounded-lg overflow-hidden shadow-xl">
                <img :src="'/images/home-hero.png'" alt="Hero Background" class="w-full h-64 object-cover object-center">
                <div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h2 class="text-4xl text-white font-bold">Welcome to Our Application</h2>
                </div>
            </div>
            <div class="mt-6">
                <p class="text-gray-700">
                    This content is wrapped inside the Master Layout, which provides the Header and Footer.
                </p>
            </div>
        </div>
    </MasterLayout>
</template>

<script>
import { useHead } from '@unhead/vue'
import MasterLayout from '../layouts/MasterLayout.vue';

export default {
    name: 'Index',
    components: {
        MasterLayout
    },
    setup() {
        useHead({
            title: 'Home - Laravel + Vue App',
            meta: [
                {
                    name: 'description',
                    content: 'Welcome to the home page of our Laravel + Vue application.'
                }
            ]
        })
    }
}
</script>
