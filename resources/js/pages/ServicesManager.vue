<template>
    <MasterLayout>
        <div class="px-4 py-8 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
            <!-- Header Section -->
            <div class="md:flex md:items-center md:justify-between mb-10 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div class="flex-1 min-w-0">
                    <h2 class="text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                        Services Console
                    </h2>
                    <p class="mt-2 text-base text-gray-600">
                        Operational control for your business service portfolio.
                    </p>
                </div>
                <div class="mt-5 flex md:mt-0 md:ml-4">
                    <button @click="openModal" type="button" class="inline-flex items-center px-6 py-3 border border-transparent rounded-full shadow-md text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 hover:scale-105 transform transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg>
                        Add Service
                    </button>
                </div>
            </div>

            <!-- Loading Indicator -->
            <div v-if="loading" class="flex flex-col justify-center items-center h-64 space-y-4">
                <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
                <p class="text-indigo-600 font-medium animate-pulse">Synchronizing database...</p>
            </div>

            <!-- Services List Grid/Table -->
            <div v-else class="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th scope="col" class="px-8 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Service</th>
                                <th scope="col" class="px-8 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                                <th scope="col" class="px-8 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Price</th>
                                <th scope="col" class="relative px-8 py-5">
                                    <span class="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-100">
                            <tr v-for="service in services" :key="service.id" class="hover:bg-indigo-50 transition duration-150 group">
                                <td class="px-8 py-5 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <div class="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition duration-200">
                                            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                        </div>
                                        <div class="ml-4">
                                            <div class="text-sm font-bold text-gray-900">{{ service.name }}</div>
                                            <div class="text-xs text-gray-400 font-mono">/service/{{ service.slug }}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-8 py-5 whitespace-nowrap">
                                    <span class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 border border-green-200 uppercase tracking-tighter">
                                        Live
                                    </span>
                                </td>
                                <td class="px-8 py-5 whitespace-nowrap text-sm font-black text-indigo-600">
                                    ${{ service.price }}
                                </td>
                                <td class="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
                                    <div class="flex justify-end space-x-3 opacity-0 group-hover:opacity-100 transition duration-200">
                                        <router-link :to="{ name: 'service.detail', params: { slug: service.slug }}" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="View Detail">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                        </router-link>
                                        <button @click="editService(service)" class="p-2 text-amber-600 hover:bg-amber-50 rounded-lg" title="Edit Service">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                        </button>
                                        <button @click="deleteService(service.id)" class="p-2 text-rose-600 hover:bg-rose-50 rounded-lg" title="Delete Service">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="services.length === 0">
                                <td colspan="4" class="px-8 py-20 whitespace-nowrap text-center">
                                    <div class="flex flex-col items-center space-y-3">
                                        <div class="p-4 bg-gray-50 rounded-full">
                                            <svg class="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                                        </div>
                                        <p class="text-gray-400 text-lg font-medium">No services found. Start by adding your first one.</p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Enhanced Modal/Form -->
            <transition name="fade">
                <div v-if="showModal" class="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div class="flex items-center justify-center min-h-screen px-4 py-8 text-center sm:block sm:p-0">
                        <!-- Overlay -->
                        <div class="fixed inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm transition-opacity" aria-hidden="true" @click="closeModal"></div>

                        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                        <div class="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-xl sm:w-full border border-gray-100">
                            <div class="bg-indigo-600 px-8 py-6">
                                <h3 class="text-2xl font-bold text-white" id="modal-title">
                                    {{ editingId ? 'Edit Performance Service' : 'Configure New Service' }}
                                </h3>
                                <p class="mt-1 text-indigo-100 text-sm opacity-80">Please provide precise technical details for the service.</p>
                            </div>
                            
                            <form @submit.prevent="handleSubmit" class="p-8 space-y-6">
                                <div class="space-y-1">
                                    <label for="name" class="block text-sm font-bold text-gray-700 uppercase tracking-tight">Public Name</label>
                                    <input type="text" v-model="form.name" id="name" required placeholder="e.g. Premium Home Cleansing" 
                                           class="mt-1 block w-full border-gray-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 bg-gray-50 border">
                                </div>
                                <div class="grid grid-cols-2 gap-4">
                                    <div class="space-y-1">
                                        <label for="slug" class="block text-sm font-bold text-gray-700 uppercase tracking-tight">Dynamic URL Key</label>
                                        <input type="text" v-model="form.slug" id="slug" placeholder="auto-generated" 
                                               class="mt-1 block w-full border-gray-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 bg-gray-50 border font-mono text-xs">
                                        <p class="text-[10px] text-gray-400">Leave blank to generate from name</p>
                                    </div>
                                    <div class="space-y-1">
                                        <label for="price" class="block text-sm font-bold text-gray-700 uppercase tracking-tight">Unit Price ($)</label>
                                        <input type="number" step="0.01" v-model="form.price" id="price" required placeholder="0.00"
                                               class="mt-1 block w-full border-gray-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 bg-gray-50 border">
                                    </div>
                                </div>
                                <div class="space-y-1">
                                    <label for="description" class="block text-sm font-bold text-gray-700 uppercase tracking-tight">Full Description</label>
                                    <textarea v-model="form.description" id="description" rows="4" placeholder="Detail the value proposition and scope..."
                                              class="mt-1 block w-full border-gray-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 bg-gray-50 border resize-none"></textarea>
                                </div>

                                <div class="pt-4 flex flex-col sm:flex-row-reverse gap-3">
                                    <button type="submit" 
                                            class="w-full inline-flex justify-center rounded-xl border border-transparent shadow-lg px-6 py-3 bg-indigo-600 text-base font-bold text-white hover:bg-indigo-700 hover:shadow-indigo-200 transition duration-200 sm:w-auto">
                                        {{ editingId ? 'Commit Update' : 'Initialize Service' }}
                                    </button>
                                    <button @click="closeModal" type="button" 
                                            class="w-full inline-flex justify-center rounded-xl border border-gray-200 px-6 py-3 bg-white text-base font-bold text-gray-700 hover:bg-gray-50 transition duration-200 sm:w-auto">
                                        Discard
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </transition>
        </div>
    </MasterLayout>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useHead } from '@unhead/vue/legacy';
import MasterLayout from '../layouts/MasterLayout.vue';

export default {
    name: 'ServicesManager',
    components: { MasterLayout },
    setup() {
        useHead({
            title: 'Services Console - Operations',
        });

        const services = ref([]);
        const loading = ref(true);
        const showModal = ref(false);
        const editingId = ref(null);
        const form = ref({
            name: '',
            slug: '',
            description: '',
            price: ''
        });

        const fetchServices = async () => {
            loading.value = true;
            try {
                const response = await axios.get('/api/services');
                services.value = response.data;
            } catch (error) {
                console.error('Error fetching services:', error);
            } finally {
                setTimeout(() => { loading.value = false; }, 400); // Subtle delay for smoother transition
            }
        };

        const handleSubmit = async () => {
            try {
                if (editingId.value) {
                    await axios.put(`/api/services/${editingId.value}`, form.value);
                } else {
                    await axios.post('/api/services', form.value);
                }
                closeModal();
                fetchServices();
            } catch (error) {
                console.error('Error saving service:', error.response?.data || error);
                alert(error.response?.data?.message || 'Error saving service. Check console.');
            }
        };

        const editService = (service) => {
            editingId.value = service.id;
            form.value = { ...service };
            showModal.value = true;
        };

        const deleteService = async (id) => {
            if (confirm('Are you sure you want to permanently delete this service?')) {
                try {
                    await axios.delete(`/api/services/${id}`);
                    fetchServices();
                } catch (error) {
                    console.error('Error deleting service:', error);
                }
            }
        };

        const openModal = () => {
            editingId.value = null;
            form.value = { name: '', slug: '', description: '', price: '' };
            showModal.value = true;
        };

        const closeModal = () => {
            showModal.value = false;
        };

        onMounted(fetchServices);

        return {
            services,
            loading,
            showModal,
            editingId,
            form,
            handleSubmit,
            editService,
            deleteService,
            openModal,
            closeModal
        };
    }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
