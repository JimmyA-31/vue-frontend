<script setup lang="ts">
import { onMounted } from 'vue';
import { useProductStore } from '../stores/productStore';

const store = useProductStore();

onMounted(() => {
  store.fetchProducts();
});
</script>

<template>
    <div>
        <h2>Productos</h2>

        <routerlink to="products/create">Crear</routerlink>

        <div v-if="store.loading">Cargando...</div>

        <ul v-else>
            <li v-for="p in store.products" :key="p.id">
                {{ p.name }} - {{ p.price }}
            </li>
        </ul>
    </div>
</template>