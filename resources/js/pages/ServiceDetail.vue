<template>
    <MasterLayout>
        <div v-if="loading" class="flex justify-center items-center h-64">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
        
        <div v-else-if="service" class="bg-gray-50 min-h-screen pb-12">
            <!-- Hero Section -->
            <div class="relative bg-indigo-800 h-64 sm:h-80 lg:h-96">
                <div class="absolute inset-0">
                    <img :src="'/images/home-hero.png'" alt="Service Hero" class="w-full h-full object-cover mix-blend-multiply filter blur-sm">
                    <div class="absolute inset-0 bg-indigo-800 opacity-60"></div>
                </div>
                <div class="relative max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
                    <h1 class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">{{ service.name }}</h1>
                    <p class="mt-6 text-xl text-indigo-100 max-w-3xl">Professional service tailored to your needs.</p>
                </div>
            </div>

            <!-- Content Section -->
            <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div class="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div class="px-4 py-5 sm:px-6 flex justify-between items-center">
                        <div>
                            <h3 class="text-lg leading-6 font-medium text-gray-900">Service Details</h3>
                            <p class="mt-1 max-w-2xl text-sm text-gray-500">Comprehensive information about this service.</p>
                        </div>
                        <div class="text-2xl font-bold text-indigo-600">
                            ${{ service.price }}
                        </div>
                    </div>
                    <div class="border-t border-gray-200 px-4 py-5 sm:p-0">
                        <dl class="sm:divide-y sm:divide-gray-200">
                            <div class="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt class="text-sm font-medium text-gray-500">Service Name</dt>
                                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ service.name }}</dd>
                            </div>
                            <div class="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt class="text-sm font-medium text-gray-500">Price</dt>
                                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">${{ service.price }} USD</dd>
                            </div>
                            <div class="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt class="text-sm font-medium text-gray-500">Description</dt>
                                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 leading-relaxed">
                                    {{ service.description || 'No description provided for this service yet. We pride ourselves on providing the highest quality of work for our clients.' }}
                                </dd>
                            </div>
                            <div class="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt class="text-sm font-medium text-gray-500">Availability</dt>
                                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        Active
                                    </span>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <!-- Call to Action -->
                <div class="mt-12 bg-white rounded-lg shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
                    <div class="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
                        <div class="lg:self-center">
                            <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                                <span class="block">Ready to get started?</span>
                                <span class="block">Book this service today.</span>
                            </h2>
                            <p class="mt-4 text-lg leading-6 text-gray-500">Our team is ready to provide you with the best cleaning experience possible. Contact us for a custom quote or immediate booking.</p>
                            <router-link to="/contact" class="mt-8 bg-indigo-600 border border-transparent rounded-md shadow px-5 py-3 inline-flex items-center text-base font-medium text-white hover:bg-indigo-700">Contact Sales</router-link>
                        </div>
                    </div>
                    <div class="-mt-6 aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1">
                        <img class="transform translate-x-6 translate-y-6 rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20" :src="'/images/home-hero.png'" alt="App screenshot">
                    </div>
                </div>
            </div>
        </div>

        <div v-else class="flex flex-col justify-center items-center h-64">
            <p class="text-gray-500 text-xl font-medium">Service not found.</p>
            <router-link to="/services" class="mt-4 text-indigo-600 hover:text-indigo-800">Back to Services</router-link>
        </div>
    </MasterLayout>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { useHead } from '@unhead/vue/legacy';
import MasterLayout from '../layouts/MasterLayout.vue';

export default {
    name: 'ServiceDetail',
    components: { MasterLayout },
    setup() {
        const route = useRoute();
        const service = ref(null);
        const loading = ref(true);

        const fetchService = async () => {
            try {
                const response = await axios.get(`/api/services/by-slug/${route.params.slug}`);
                service.value = response.data;
                
                useHead({
                    title: `${service.value.name} - My App`,
                });
            } catch (error) {
                console.error('Error fetching service:', error);
            } finally {
                loading.value = false;
            }
        };

        onMounted(fetchService);

        return {
            service,
            loading
        };
    }
}
</script>
