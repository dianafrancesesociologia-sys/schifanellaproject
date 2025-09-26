<template>
  <div class="container py-5">
    <h1 class="mb-4">Fumetti letti</h1>

    <div v-if="items.length" class="row g-4">
      <div v-for="c in items" :key="c.id" class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <img :src="c.cover" :alt="c.title" class="card-img-top" style="height:220px;object-fit:cover" />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ c.title }}</h5>
            <p class="small text-muted mb-2">{{ c.author }} — {{ c.year }}</p>

            <div class="mb-2">
              <span v-for="t in c.tags" :key="t" class="badge bg-secondary me-1">{{ t }}</span>
            </div>

            <p class="small text-muted mb-2">Letto il: {{ formatDate(c.dateRead) }}</p>

            <div class="mt-auto d-flex gap-2">
              <router-link class="btn btn-outline-dark btn-sm" :to="{ name:'comic-detail', params:{ id:c.id } }">Dettagli</router-link>
              <button class="btn btn-outline-danger btn-sm" @click="$store.commit('toggleRead', c.id)">Segna come non letto</button>
              <router-link class="btn btn-primary btn-sm" :to="{ name:'comic-detail', params:{ id:c.id }, hash:'#recensioni' }">
                Scrivi recensione
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <p v-else class="text-center text-muted">Non hai ancora segnato fumetti come letti.</p>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";
const store = useStore();
const items = computed(() => store.getters.readItems);

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("it-IT", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric"
  });
</script>

