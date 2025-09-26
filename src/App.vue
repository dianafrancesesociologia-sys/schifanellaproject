<template>
  <div id="app">
    <NavBar />

    <!-- RouterView con transizione di pagina -->
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>

    <AppFooter />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import NavBar from '@/components/NavBar.vue';
import AppFooter from '@/components/AppFooter.vue';
</script>

<style>
html, body, #app {
  min-height: 100%;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(.98) rotate(-1deg);
  filter: blur(4px);
}
.page-enter-to {
  opacity: 1;
  transform: none;
  filter: blur(0);
}
.page-enter-active {
  transition: all .55s cubic-bezier(.22,1.28,.36,1);
}
.page-leave-from { opacity: 1; }
.page-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(.98) rotate(1deg);
}
.page-leave-active {
  transition: all .32s cubic-bezier(.4,0,.6,1);
}
@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none !important;
  }
}
</style>
