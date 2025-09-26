<template>
  <div>
    <section class="hero text-center py-5">
      <div class="container">
        <h1 class="fw-bold">Fumetti d’epoca, storie senza tempo</h1>
        <p class="lead mt-2">Corto Maltese, Valentina e Zagor in edizioni selezionate.</p>
        <router-link class="btn btn-warning btn-lg mt-3 fw-bold" to="/prodotti">
          Esplora Prodotti
        </router-link>
      </div>
    </section>

    
    <section class="container py-5">
      <h2 class="mb-3 text-center">Vetrina</h2>

      <div
        id="homeCarousel"
        class="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="3000"
        data-bs-pause="hover"
      >
        
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img class="d-block w-100 carousel-img" src="/covers/slide1.jpg" alt="Valentina" @error="onErr">
            <div class="carousel-caption d-none d-md-block">
              <h5>Valentina</h5>
            </div>
          </div>

          <div class="carousel-item">
            <img class="d-block w-100 carousel-img" src="/covers/slide2.jpg" alt="Zagor" @error="onErr">
            <div class="carousel-caption d-none d-md-block">
              <h5>Zagor</h5>
            </div>
          </div>

          <div class="carousel-item">
            <img class="d-block w-100 carousel-img" src="/covers/slide3.jpg" alt="Corto Maltese" @error="onErr">
            <div class="carousel-caption d-none d-md-block">
              <h5>Corto Maltese</h5>
            </div>
          </div>
        </div>

        
        <button class="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Precedente</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Successiva</span>
        </button>
      </div>
    </section>

    <section class="container py-4">
      <div class="card h-100">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h2 class="h5 mb-0">Wishlist</h2>
            <span class="badge bg-warning text-dark">{{ favCount }}</span>
          </div>

          <div v-if="favPreview.length" class="d-flex gap-3">
            <div v-for="c in favPreview" :key="c.id" class="text-center" style="width:90px">
              <img :src="c.cover" :alt="c.title" class="rounded border mb-1"
                   style="width:90px;height:120px;object-fit:cover" @error="onErr" />
              <small class="d-block text-truncate">{{ c.title }}</small>
            </div>
          </div>
          <p v-else class="text-muted mb-2">Nessun elemento in wishlist.</p>

          <router-link class="btn btn-outline-dark btn-sm mt-2" :to="{ name:'wishlist' }">
            Vai alla Wishlist
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();

// contatore wishlist
const favCount = computed(() => store.getters?.favCount ?? 0);


const favPreview = computed(() => {
  const favs = store.state?.favorites ?? [];
  return favs.slice(0, 3)
             .map(id => store.getters?.byId?.(id))
             .filter(Boolean);
});


const onErr = (e) => {
  if (e.target.dataset.fallback) return;
  e.target.dataset.fallback = "1";
  e.target.src = "/covers/placeholder.jpg";
};
</script>

<style scoped>

.hero {
  background: #cb2f2a;
  color: #fff;
  border-bottom: 6px solid #000;
}


.carousel-img{
  height: 420px;
  object-fit: cover;
}
.carousel-caption{
  background: rgba(0,0,0,.45);
  border-radius: .6rem;
  padding: .5rem 1rem;
  text-shadow: 0 1px 2px rgba(0,0,0,.6);
}
.carousel-control-prev-icon,
.carousel-control-next-icon{
  filter: drop-shadow(0 0 4px rgba(0,0,0,.7));
}
</style>



