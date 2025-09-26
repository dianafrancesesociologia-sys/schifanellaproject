<template>
  <div class="container py-5">
    <header class="mb-4 text-center">
      <h1 class="fw-bold">Eventi & Workshop</h1>
      <p class="text-muted">Corsi di fumetto, laboratori di illustrazione e aperitivi a tema.</p>
    </header>

    <div class="row g-2 align-items-end mb-4">
      <div class="col-12 col-md-6">
        <label class="form-label">Cerca</label>
        <input v-model="search" type="search" class="form-control" placeholder="Titolo, luogo, parola chiave…" />
      </div>
      <div class="col-12 col-md-6">
        <label class="form-label">Tipologia</label>
        <div class="btn-group w-100" role="group">
          <input class="btn-check" type="radio" id="tutti" value="all" v-model="type" />
          <label class="btn btn-outline-dark" for="tutti">Tutti</label>

          <input class="btn-check" type="radio" id="corso" value="Corso" v-model="type" />
          <label class="btn btn-outline-dark" for="corso">Corso</label>

          <input class="btn-check" type="radio" id="workshop" value="Workshop" v-model="type" />
          <label class="btn btn-outline-dark" for="workshop">Workshop</label>

          <input class="btn-check" type="radio" id="aperitivo" value="Aperitivo" v-model="type" />
          <label class="btn btn-outline-dark" for="aperitivo">Aperitivo</label>
        </div>
      </div>
    </div>

    <!-- Lista eventi -->
    <div class="row g-4">
      <div v-for="e in filtered" :key="e.id" class="col-12 col-md-6 col-lg-4">
        <EventCard :event="e" @details="openBanner" />
      </div>
    </div>

    <p v-if="!filtered.length" class="text-center text-muted mt-4">
      Nessun evento corrisponde ai filtri selezionati.
    </p>

    <!-- Banner Offcanvas dal basso -->
    <div
      class="offcanvas offcanvas-bottom rc-offcanvas"
      tabindex="-1"
      id="eventBanner"
      ref="bannerRef"
      aria-labelledby="eventBannerLabel"
    >
      <div class="offcanvas-header py-2">
        <h5 class="offcanvas-title m-0" id="eventBannerLabel">{{ selected?.title }}</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Chiudi"></button>
      </div>

      <div class="offcanvas-body py-3">
        <div class="row g-3 align-items-center">
          <div class="col-12 col-md-8">
            <div class="small text-muted">
              <div><strong>Tipologia:</strong> {{ selected?.type }}</div>
              <div><strong>Quando:</strong> {{ selected && formatDate(selected.date) }} — {{ selected?.time }}</div>
              <div><strong>Dove:</strong> {{ selected?.location }}</div>
              <div v-if="selected"><strong>Prezzo:</strong> {{ selected.price ? (selected.price.toFixed(2) + ' €') : 'Gratis' }}</div>
            </div>
            <p class="mb-0 mt-2">{{ selected?.description }}</p>
          </div>

          <div class="col-12 col-md-4 d-flex gap-2 justify-content-md-end">
            <a :href="signupHref" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Iscriviti</a>
            <button class="btn btn-outline-secondary btn-sm" data-bs-dismiss="offcanvas">Chiudi</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Offcanvas } from 'bootstrap';   
import EventCard from '@/components/EventCard.vue';

const events = ref([
  { id: 'c1', title: 'Corso base di Fumetto', type: 'Corso', date: '2025-10-05', time: '18:30–20:30',
    location: 'Retro Comics Lab, Torino', price: 79, image: '/covers/c1.jpg', signup: '#',
    description: 'Impara le basi del fumetto: gabbie, balloon, inchiostrazione e ritmo della tavola.' },
  { id: 'w1', title: 'Workshop di Inchiostrazione', type: 'Workshop', date: '2025-10-12', time: '15:00–19:00',
    location: 'Retro Comics Lab, Torino', price: 49, image: '/covers/events1.jpg', signup: '#',
    description: 'Tecniche di inchiostrazione tradizionale e digitale. Porta i tuoi pennelli preferiti!' },
  { id: 'a1', title: 'Aperitivo a tema Fumetto', type: 'Aperitivo', date: '2025-10-18', time: '19:00–21:30',
    location: 'Bar Bonelli, Torino', price: 0, image: '/covers/a1.jpg', signup: '#',
    description: 'Incontro informale tra appassionati, scambio albi e talk lampo con illustratori locali.' },
  { id: 'w2', title: 'Laboratorio di Character Design', type: 'Workshop', date: '2025-11-02', time: '10:00–13:00',
    location: 'Retro Comics Lab, Torino', price: 59, image: '/covers/w1.jpg', signup: '#',
    description: 'Crea personaggi memorabili: silhouette, espressioni, pose e turn-around.' }
]);

const search = ref('');
const type   = ref('all');

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return events.value.filter((e) => {
    const okType = type.value === 'all' ? true : e.type === type.value;
    const okText = !q ? true
      : [e.title, e.location, e.description, e.type].join(' ').toLowerCase().includes(q);
    return okType && okText;
  });
});

const formatDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('it-IT', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
  });

// --- Offcanvas (banner) ---
const selected   = ref(null);
const bannerRef  = ref(null);
let bannerInstance = null;

const openBanner = (ev) => {
  selected.value = ev;
  if (bannerInstance) bannerInstance.show();
};

onMounted(() => {
  if (bannerRef.value) {
    bannerInstance = new Offcanvas(bannerRef.value);  // ✅ nessuna dipendenza da window.bootstrap
  }
});

// href sicuro per "Iscriviti"
const signupHref = computed(() => {
  const ev = selected.value;
  if (!ev) return '#';
  if (ev.signup && ev.signup !== '#') return ev.signup;
  return mailtoFrom(ev);
});

const mailtoFrom = (ev) => {
  const to = 'info@retrocomics.example'; // ← cambia con la tua mail
  const subject = encodeURIComponent(`Iscrizione: ${ev.title}`);
  const body = encodeURIComponent(
    `Ciao,\nvorrei iscrivermi all'evento:\n\n` +
    `Titolo: ${ev.title}\nData: ${formatDate(ev.date)} — ${ev.time}\n` +
    `Luogo: ${ev.location}\n\nIl mio nome: ______\nNote: ______`
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
};
</script>

<style scoped>
.rc-offcanvas {
  border-top: 6px solid var(--retro-yellow);
  box-shadow: 0 -12px 30px rgba(0,0,0,.15);
  height: auto;
  max-height: 55vh;
}
.rc-offcanvas .offcanvas-title {
  font-family: 'Bangers', cursive;
  letter-spacing: 1px;
  text-transform: uppercase;
}
</style>





