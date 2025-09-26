<template>
  <div class="card h-100">
    <img :src="comic.cover" class="card-img-top" :alt="comic.title" />

    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ comic.title }}</h5>
      <p class="text-muted small mb-2">
        {{ comic.author }} — {{ comic.year }}
      </p>

      <div class="mt-auto">
        <slot name="stock">
          <StockBadge :qty="comic.stock" />
        </slot>
      </div>

      <div class="mt-2">
        <span v-for="t in comic.tags" :key="t" class="badge bg-secondary me-1">
          {{ t }}
        </span>
      </div>

      <div v-if="showActions" class="mt-3 d-flex gap-2">
        <RouterLink
          :to="{ name: 'comic-detail', params: { id: comic.id } }"
          class="btn btn-outline-dark btn-sm"
        >
          Dettagli
        </RouterLink>

        <button class="btn btn-light btn-sm" @click="$emit('toggle-fav', comic.id)">
          <span v-if="isFav">💖</span><span v-else>♡</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import StockBadge from "./StockBadge.vue";

defineProps({
  comic: { type: Object, required: true },
  isFav: { type: Boolean, default: false },
  showActions: { type: Boolean, default: true },
});

defineEmits(["toggle-fav"]);
</script>
