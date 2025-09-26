<template>
  <div class="container py-5">
    <h1 class="mb-4">Catalogo</h1>

    <SearchBar
      v-model="searchLocal"
      placeholder="Cerca per titolo, autore o tag…"
      @submit="noop"
    />

    <div class="row g-4 mt-2" v-if="filtered.length">
      <div v-for="c in filtered" :key="c.id" class="col-12 col-md-6 col-lg-4">
        <ComicCard
          :comic="c"
          :isFav="favSet.has(c.id)"
          @toggle-fav="toggleFav"
        />
      </div>
    </div>

    <p v-else class="text-muted">Nessun fumetto trovato.</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useStore } from 'vuex';
import ComicCard from '@/components/ComicCard.vue';
import SearchBar from '@/components/SearchBar.vue';

const store = useStore();

// elenco fumetti dallo store
const products = computed(() => store.state.comics || []);


const favSet = computed(() => new Set(store.state.favorites || []));

const toggleFav = (id) => store.commit('toggleFavorite', id);

// ricerca semplice
const searchLocal = ref('');
const filtered = computed(() => {
  const s = searchLocal.value.trim().toLowerCase();
  if (!s) return products.value;
  return products.value.filter((c) => {
    const hay = [c.title, c.author, ...(c.tags || []), String(c.year || '')]
      .join(' ')
      .toLowerCase();
    return hay.includes(s);
  });
});
const noop = () => {};
</script>
