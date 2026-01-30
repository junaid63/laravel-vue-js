<template>
    <MasterLayout>
        <div class="px-4 py-6 sm:px-0">
            <h1 class="text-3xl font-bold text-gray-900 mb-6">About Us</h1>
            <div class="bg-white shadow overflow-hidden sm:rounded-lg p-6">
                <div class="md:flex">
                    <div class="md:w-1/2 mb-4 md:mb-0 md:mr-6">
                        <img :src="'/images/about-team.png'" alt="Our Team" class="rounded-lg shadow-md w-full h-auto">
                    </div>
                    <div class="md:w-1/2">
                        <p class="text-gray-700 leading-relaxed mb-4">
                            Welcome to our application. We are dedicated to providing the best experience possible using Laravel and Vue.js.
                        </p>
                        <p class="text-gray-700 leading-relaxed">
                            This page demonstrates how to create a new page component and route to it using Vue Router.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </MasterLayout>
</template>

<script>
import { useHead } from '@unhead/vue'
import MasterLayout from '../layouts/MasterLayout.vue';

export default {
    name: 'About',
    components: {
        MasterLayout
    },
    setup() {
        useHead({
            title: 'About Us - Laravel + Vue App',
            meta: [
                {
                    name: 'description',
                    content: 'Learn more about our team and mission on the About Us page.'
                }
            ]
        })
    }
}
</script>
