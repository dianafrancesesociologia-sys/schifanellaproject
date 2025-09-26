<template>
  <div class="card h-100">
    <img :src="event.image" :alt="event.title" class="card-img-top" />

    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-start">
        <h2 class="h5 card-title mb-2">{{ event.title }}</h2>
        <span v-if="event.type" class="badge bg-success ms-2">{{ event.type }}</span>
      </div>

      <ul class="list-unstyled small text-muted mb-3">
        <li><strong>Data:</strong> {{ formatDate(event.date) }} — {{ event.time }}</li>
        <li><strong>Luogo:</strong> {{ event.location }}</li>
        <li v-if="event.price !== undefined">
          <strong>Prezzo:</strong>
          {{ event.price === 0 ? 'Gratis' : (event.price.toFixed ? event.price.toFixed(2) : event.price) + ' €' }}
        </li>
      </ul>

      <p class="mb-3">{{ event.description }}</p>

      <div class="mt-auto d-flex gap-2">
      
        <button
          type="button"
          class="btn btn-outline-dark btn-sm"
          @click="emit('details', event)"
        >
          Dettagli
        </button>

        <a
          v-if="event.signup && event.signup !== '#'"
          :href="event.signup"
          class="btn btn-primary btn-sm"
          target="_blank"
          rel="noopener"
        >ISCRIVITI</a>
        <a
          v-else
          :href="mailtoHref(event)"
          class="btn btn-primary btn-sm"
        >ISCRIVITI</a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  event: { type: Object, required: true }
});

const emit = defineEmits(['details']);

const formatDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('it-IT', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
  });

const mailtoHref = (ev) => {
  const to = 'info@retrocomics.example'; // cambia con la tua mail
  const subject = encodeURIComponent(`Iscrizione: ${ev.title}`);
  const body = encodeURIComponent(
    `Ciao,\nvorrei iscrivermi all'evento:\n\n` +
    `Titolo: ${ev.title}\nData: ${formatDate(ev.date)} — ${ev.time}\n` +
    `Luogo: ${ev.location}\n\nIl mio nome: ______\nNote: ______`
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
};
</script>


