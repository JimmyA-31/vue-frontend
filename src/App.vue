<script setup lang="ts"></script>

<template>
  <nav>
    <router-link to="/">Dashboard</router-link>
    <router-link to="/products">Productos</router-link>
    <router-link to="/categories">Categorias</router-link>
  </nav>

  <router-view></router-view>
</template>

<style scoped></style>
