<template>
  <section class="container py-5" v-if="comic">
    <div class="mb-3">
      <RouterLink :to="{ name: 'products' }" class="btn btn-outline-secondary btn-sm">
        ← Torna al catalogo
      </RouterLink>
    </div>

    <div class="row g-4">
      
      <div class="col-12 col-md-4">
        <img
          :src="comic.cover"
          :alt="`Copertina di ${comic.title}`"
          class="img-fluid rounded border w-100"
          style="max-height: 540px; object-fit: cover"
        />
        <div class="mt-3 d-flex gap-2">
          <button class="btn btn-outline-primary btn-sm" @click="toggleFav">
            <span v-if="isFav">★ Nei preferiti</span>
            <span v-else>☆ Aggiungi ai preferiti</span>
          </button>
          <button class="btn btn-outline-success btn-sm" @click="toggleRead">
            <span v-if="isRead">✔️ Letto</span>
            <span v-else>Segna come letto</span>
          </button>
        </div>
      </div>

      <div class="col-12 col-md-8">
        <h1 class="h3 mb-2">{{ comic.title }}</h1>
        <p class="text-muted mb-3">di {{ comic.author }} • {{ comic.year }}</p>

        <div class="mb-3">
          <span class="badge bg-secondary me-2" v-for="t in comic.tags" :key="t">{{ t }}</span>
        </div>

        <p class="lead">{{ comic.synopsis }}</p>

        
        <div class="mt-4">
          <span :class="comic.stock > 0 ? 'text-success' : 'text-danger'">
            {{ comic.stock > 0 ? 'Disponibile' : 'Non disponibile' }}
          </span>
        </div>

        <hr class="my-4" />

        <div>
          <h2 class="h5 mb-2">Recensioni</h2>
          <p v-if="reviews.length === 0" class="text-muted">Ancora nessuna recensione.</p>
          <ul v-else class="list-group mb-3">
            <li class="list-group-item" v-for="r in reviews" :key="r.id">
              <div class="d-flex justify-content-between">
                <strong>{{ r.author || 'Anonimo' }}</strong>
                <small class="text-muted">{{ new Date(r.createdAt).toLocaleString() }}</small>
              </div>
              <div>Voto: {{ r.rating }}/5</div>
              <p class="mb-0">{{ r.text }}</p>
            </li>
          </ul>
          <div v-if="avg > 0" class="mb-3">
            <strong>Media voti:</strong> {{ avg.toFixed(1) }}/5
          </div>
        </div>

        <h2 class="h5">Scrivi una recensione</h2>
        <form @submit.prevent="submitReview" class="vstack gap-2">
          <div>
            <label class="form-label">Nome</label>
            <input v-model.trim="form.author" class="form-control" placeholder="Anonimo" />
          </div>

          <div>
            <label class="form-label">Voto (1–5)</label>
            <input v-model.number="form.rating" type="number" min="1" max="5" class="form-control" required />
          </div>

          <div>
            <label class="form-label">Testo</label>
            <textarea v-model.trim="form.text" rows="4" class="form-control" required></textarea>
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-primary" type="submit">Invia recensione</button>
            <button class="btn btn-outline-secondary" type="button" @click="resetForm">Annulla</button>
          </div>
        </form>
      </div>
    </div>
  </section>

  <section v-else class="container py-5">
    <h1 class="h3">Fumetto non trovato</h1>
    <RouterLink :to="{ name: 'products' }" class="btn btn-outline-secondary btn-sm mt-2">
      Torna al catalogo
    </RouterLink>
  </section>
</template>

<script setup>
import { computed, reactive } from "vue";
import { useRoute, RouterLink } from "vue-router";
import { useStore } from "vuex";

const route = useRoute();
const store = useStore();


const id = route.params.id;
const comic = computed(() => store.getters?.byId?.(id));


const isFav = computed(() => store.state.favorites?.includes?.(id));
const isRead = computed(() => store.state.readList?.some?.((x) => x.id === id));
const toggleFav = () => store.commit("toggleFavorite", id);
const toggleRead = () => store.commit("toggleRead", id);

const reviews = computed(() => store.getters?.reviewsByComic?.(id) || []);
const avg = computed(() => store.getters?.avgRating?.(id) || 0);

const form = reactive({ author: "", rating: 5, text: "" });

const resetForm = () => {
  form.author = "";
  form.rating = 5;
  form.text = "";
};

const submitReview = () => {
  if (!comic.value) return;
  store.commit("addReview", {
    comicId: id,
    review: {
      id: String(Date.now()),
      author: form.author || "Anonimo",
      rating: Number(form.rating) || 5,
      text: form.text.trim(),
      createdAt: new Date().toISOString(),
    },
  });
  resetForm();
};
</script>

<style scoped>
.lead { font-size: 1.05rem; }
</style>
