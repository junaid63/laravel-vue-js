<template>
    <MasterLayout>
        <div class="px-4 py-6 sm:px-0">
            <h1 class="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>


            <div class="bg-white shadow sm:rounded-lg overflow-hidden">
                <div class="md:flex">
                    <div class="md:w-1/3 bg-indigo-50 p-6 flex items-center justify-center">
                        <img :src="'/images/contact-support.png'" alt="Contact Support" class="w-full h-auto object-contain">
                    </div>
                    <div class="md:w-2/3 px-4 py-5 sm:p-6">
                        <h3 class="text-lg leading-6 font-medium text-gray-900">
                            Get in touch
                        </h3>
                    <div class="mt-2 text-sm text-gray-500">
                        <p>This is a demo contact page. No real emails will be sent.</p>
                    </div>
                    <form class="mt-5 sm:flex sm:items-center">
                        <div class="w-full sm:max-w-xs">
                            <label for="email" class="sr-only">Email</label>
                            <input type="email" name="email" id="email" class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 border" placeholder="you@example.com">
                        </div>
                        <button type="submit" class="mt-3 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                            Send
                        </button>
                    </form>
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
    name: 'Contact',
    components: {
        MasterLayout
    },
    setup() {
        useHead({
            title: 'Contact Us - Laravel + Vue App',
            meta: [
                {
                    name: 'description',
                    content: 'Get in touch with us via our contact form.'
                }
            ]
        })
    }
}
</script>
