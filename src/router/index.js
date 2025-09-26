import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '@/views/HomeView.vue';
import BioView from '@/views/BioView.vue';
import ProductsView from '@/views/ProductsView.vue';
import ComicDetail from '@/views/ComicDetail.vue';
import ContactsView from '@/views/ContactsView.vue';
import WishlistView from '@/views/WishListView.vue';
import ReadListView from '@/views/ReadListView.vue';
import EventsView from '@/views/EventsView.vue';

const routes = [
  { path: '/',             name: 'home',         component: HomeView,     meta: { title: 'Retro Comics — Home' } },
  { path: '/bio',          name: 'bio',          component: BioView,      meta: { title: 'Biografia' } },
  { path: '/prodotti',     name: 'products',     component: ProductsView, meta: { title: 'Catalogo' } },
  { path: '/prodotti/:id', name: 'comic-detail', component: ComicDetail,  props: true, meta: { title: 'Dettaglio fumetto' } },
  { path: '/contatti',     name: 'contacts',     component: ContactsView, meta: { title: 'Contatti' } },
  { path: '/wishlist',     name: 'wishlist',     component: WishlistView, meta: { title: 'Wishlist' } },
  { path: '/letti',        name: 'readlist',     component: ReadListView, meta: { title: 'Letti' } },
  { path: '/eventi',       name: 'events',       component: EventsView,   meta: { title: 'Eventi & Workshop' } },

];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title;
});

export default router;

