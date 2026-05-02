<script setup lang="ts">
import { useProductStore } from '../stores/productStore';
import { ref } from 'vue';
import {useRouter} from 'vue-router';

const store = useProductStore();
const router = useRouter();

const form = ref({
  name: '',
  price: 0,
  stock: 0,
  category_id: 1
});

const submit = async () => {
  if(!form.value.name) {
    alert('El nombre es requerido');
    return;
  }
  await store.createProduct(form.value);
  router.push('/products');
}
</script>

<template>
    <div>
        <h2>Crear Producto</h2>
    
        <input v-model="form.name" placeholder="Nombre">
        <input v-model="form.price" placeholder="Numero">
        <input v-model="form.stock" placeholder="Numero">

        <button @click="submit">Guardar</button>
    </div>
</template>