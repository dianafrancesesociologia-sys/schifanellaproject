<template>
  <span :class="['badge', inStock ? 'bg-success' : 'bg-danger']">
    {{ inStock ? 'Disponibile' : 'Non disponibile' }}
  </span>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({ qty: { type: Number, default: 0 } });
const inStock = computed(() => props.qty > 0);
</script>
