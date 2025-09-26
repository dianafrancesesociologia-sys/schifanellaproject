<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link class="navbar-brand brand-badge" :to="{ name: 'home' }">RETRO COMICS</router-link>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="nav" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'home' }">Home</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'bio' }">Bio</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'products' }">Prodotti</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'events' }">Eventi & Workshop</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'contacts' }">Contatti</RouterLink></li>
        </ul>

        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'wishlist' }">Wishlist</RouterLink></li>
          <li class="nav-item"><RouterLink class="nav-link" :to="{ name: 'readlist' }">I miei fumetti</RouterLink></li>
        </ul>
      </div>
    </div>
  </nav>
</template>




