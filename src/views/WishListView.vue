<template>
  <div class="container py-5">
    <h1 class="mb-4">Wishlist</h1>

    <div v-if="items.length" class="row g-4">
      <div class="col-12 col-md-6 col-lg-4" v-for="c in items" :key="c.id">
        <ComicCard :comic="c" :isFav="favSet.has(c.id)" @toggle-fav="toggleFav" />
      </div>
    </div>
    <p v-else class="text-muted">Ancora nessun preferito.</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';
import ComicCard from '@/components/ComicCard.vue';

const store = useStore();

// lista dei preferiti materializzata come oggetti fumetto
const items = computed(() =>
  (store.state.favorites || [])
    .map(id => store.getters.byId?.(id))
    .filter(Boolean)
);

const favSet = computed(() => new Set(store.state.favorites || []));
const toggleFav = (id) => store.commit('toggleFavorite', id);
</script>
