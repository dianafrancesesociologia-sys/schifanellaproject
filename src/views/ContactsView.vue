<template>
  <div class="container py-5">
    <h1>Contatti</h1>
    <form class="row g-3 col-lg-6" @submit.prevent="sent=true">
      <div class="col-md-6">
        <label class="form-label">Nome</label>
        <input v-model="name" type="text" class="form-control" required />
      </div>
      <div class="col-md-6">
        <label class="form-label">Email</label>
        <input v-model="email" type="email" class="form-control" required />
      </div>
      <div class="col-12">
        <label class="form-label">Messaggio</label>
        <textarea v-model="msg" rows="4" class="form-control"></textarea>
      </div>
      <div class="col-12">
        <button class="btn btn-primary">Invia</button>
        <span v-if="sent" class="ms-3 text-success">Grazie! Ti risponderemo presto.</span>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
const name = ref(""); const email = ref(""); const msg = ref(""); const sent = ref(false);
</script>
