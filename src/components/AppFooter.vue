<template>
  <footer class="site-footer">
    <div class="container text-center">
      © {{ year }} Retro Comics — Biblioteca del Fumetto
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.site-footer {
  background: #fff !important;   
  color: #111 !important;               
  border-top: 6px solid var(--retro-yellow);
  padding: 12px 0;
  font-family: 'Bangers', cursive;  
  text-transform: uppercase;
  letter-spacing: 1px;
}
</style>
