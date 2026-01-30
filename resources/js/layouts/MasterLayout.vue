<template>
    <div class="min-h-screen flex flex-col bg-gray-50">
        <Header />
        
        <main class="flex-grow">
            <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <!-- Page Content -->
                <slot></slot>
            </div>
        </main>

        <Footer />
    </div>
</template>

<script>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';

export default {
    name: 'MasterLayout',
    components: {
        Header,
        Footer
    }
}
</script>
