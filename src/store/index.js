import { createStore } from "vuex";

const seedComics = [
  {
    id: "corto",
    title: "Corto Maltese: Una ballata del mare salato",
    author: "Hugo Pratt",
    year: 1967,
    price: 39.9,
    stock: 5,
    cover: "/covers/corto.jpg",
    synopsis: "Il marinaio sognatore tra isole del Pacifico e misteri.",
    tags: ["avventura", "classico"],
  },
  {
    id: "valentina",
    title: "Valentina",
    author: "Guido Crepax",
    year: 1965,
    price: 29.9,
    stock: 2,
    cover: "/covers/valentina.jpg",
    synopsis: "Fotografa anticonformista: eleganza, modernità ed eros nell’opera di Crepax.",
    tags: ["autoriale", "iconico"],
  },
  {
    id: "zagor",
    title: "Zagor #1: Lo spirito con la scure",
    author: "S. Bonelli / G. Ferri",
    year: 1961,
    price: 24.9,
    stock: 0,
    cover: "/covers/zagor.jpg",
    synopsis: "Eroe di Darkwood tra avventura e leggenda.",
    tags: ["bonelli", "avventura"],
  },

  {
    id: "akira-otomo-1982",
    title: "Akira",
    author: "Katsuhiro Otomo",
    year: 1982,
    price: 39.9,
    stock: 4,
    cover: "/covers/akira.jpg",
    synopsis: "Neo-Tokyo tra gang, esperimenti psichici e rivolte. Pietra miliare del cyberpunk.",
    tags: ["cyberpunk", "giappone", "classico"],
  },
  {
    id: "ghost-in-the-shell-1989",
    title: "Ghost in the Shell",
    author: "Masamune Shirow",
    year: 1989,
    price: 34.9,
    stock: 3,
    cover: "/covers/ghost.jpg",
    synopsis: "La Maggiore Motoko Kusanagi tra IA, reti neurali e identità post-umana.",
    tags: ["cyberpunk", "giappone", "ia"],
  },
  {
    id: "appleseed-1985",
    title: "Appleseed",
    author: "Masamune Shirow",
    year: 1985,
    price: 29.9,
    stock: 5,
    cover: "/covers/apple.jpg",
    synopsis: "Utopia tecnologica e conflitti tattici dopo il collasso globale.",
    tags: ["cyberpunk", "mecha", "giappone"],
  },
  {
    id: "battle-angel-alita-1990",
    title: "Battle Angel Alita (Gunnm)",
    author: "Yukito Kishiro",
    year: 1990,
    price: 32.9,
    stock: 2,
    cover: "/covers/alita.jpg",
    synopsis: "Cyborg smarrita in una discarica: ricerca d’identità tra lotte e ricordi.",
    tags: ["cyberpunk", "giappone", "cyborg"],
  },
  {
    id: "blame-1997",
    title: "BLAME!",
    author: "Tsutomu Nihei",
    year: 1997,
    price: 27.9,
    stock: 3,
    cover: "/covers/blame.jpg",
    synopsis: "Labirinti mega-architetturali, rete fuori controllo, atmosfera straniante.",
    tags: ["cyberpunk", "giappone", "distopia"],
  },
  {
    id: "transmetropolitan-1997",
    title: "Transmetropolitan",
    author: "Warren Ellis / Darick Robertson",
    year: 1997,
    price: 35.9,
    stock: 4,
    cover: "/covers/trans.jpg",
    synopsis: "Spider Jerusalem, giornalismo gonzo in una metropoli iperconnessa.",
    tags: ["cyberpunk", "usa", "satira"],
  },
  {
    id: "hard-boiled-1990",
    title: "Hard Boiled",
    author: "Frank Miller / Geof Darrow",
    year: 1990,
    price: 26.9,
    stock: 1,
    cover: "/covers/hard.jpg",
    synopsis: "Ultra-violenza iperdettagliata in un futuro claustrofobico e meccanico.",
    tags: ["cyberpunk", "usa", "cult"],
  },
  {
    id: "ronin-1983",
    title: "Ronin",
    author: "Frank Miller",
    year: 1983,
    price: 24.9,
    stock: 2,
    cover: "/covers/ronin.jpg",
    synopsis: "Samurai reincarnato in una New York techno-mistica. Proto-cyberpunk.",
    tags: ["cyberpunk", "proto", "usa"],
  },
  {
    id: "the-long-tomorrow-1975",
    title: "The Long Tomorrow",
    author: "Moebius / Dan O’Bannon",
    year: 1975,
    price: 21.9,
    stock: 3,
    cover: "/covers/moebius.jpg",
    synopsis: "Noir futuristico che ha ispirato gran parte dell’immaginario cyberpunk.",
    tags: ["cyberpunk", "francia", "proto"],
  },
  {
    id: "ranxerox-1978",
    title: "RanXerox",
    author: "Tamburini / Liberatore",
    year: 1978,
    price: 28.9,
    stock: 2,
    cover: "/covers/ranxerox.jpg",
    synopsis: "Android romano borderline in un’Italia ipercruda e techno-degradata.",
    tags: ["cyberpunk", "italia", "cult"],
  },
  {
    id: "nathan-never-1991",
    title: "Nathan Never",
    author: "Michele Medda / Antonio Serra / Bepi Vigna",
    year: 1991,
    price: 5.9,
    stock: 8,
    cover: "/covers/nathan.jpg",
    synopsis: "Detective futuristico Bonelli tra mega-corporazioni, IA e città verticali.",
    tags: ["cyberpunk", "italia", "bonelli"],
  },
  {
    id: "shatter-1985",
    title: "Shatter",
    author: "Peter B. Gillis / Mike Saenz",
    year: 1985,
    price: 19.9,
    stock: 3,
    cover: "/covers/shatter.jpg",
    synopsis: "Primo fumetto mainstream creato digitalmente, estetica e temi cyber.",
    tags: ["cyberpunk", "usa", "storico"],
  },
];

// Normalizzazione: garantiamo che price/stock siano numeri
const normalize = (c) => ({
  ...c,
  price: Number(c.price ?? 0),
  stock: Number(c.stock ?? 0),
});

export default createStore({
  state: {
    comics: seedComics.map(normalize),
    search: "",
    favorites: [],
    readList: [],
    reviews: {},
  },

  getters: {
    comics: (s) => s.comics,
    search: (s) => s.search,
    filteredComics: (s) => {
      const q = s.search.trim().toLowerCase();
      if (!q) return s.comics;
      return s.comics.filter((c) =>
        [c.title, c.author, ...(c.tags || [])]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    },
    byId: (s) => (id) => s.comics.find((c) => c.id === id),

    favCount: (s) => s.favorites.length,
    readCount: (s) => s.readList.length,
    readItems: (s, g) =>
      s.readList
        .map(({ id, dateRead }) => ({ ...g.byId(id), dateRead, id }))
        .filter((x) => !!x && !!x.title),

    reviewsByComic: (s) => (comicId) =>
      (s.reviews[comicId] || [])
        .slice()
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    avgRating: (s, g) => (comicId) => {
      const arr = g.reviewsByComic(comicId);
      if (!arr.length) return 0;
      return (
        Math.round(
          (arr.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
            arr.length) *
            10
        ) / 10
      );
    },
  },

  mutations: {
    setSearch(state, q) {
      state.search = q;
    },

    toggleFavorite(state, id) {
      const i = state.favorites.indexOf(id);
      if (i >= 0) state.favorites.splice(i, 1);
      else state.favorites.push(id);
    },

    toggleRead(state, id) {
      const i = state.readList.findIndex((x) => x.id === id);
      if (i >= 0) state.readList.splice(i, 1);
      else state.readList.push({ id, dateRead: new Date().toISOString() });
    },

    addReview(state, { comicId, author, rating, text }) {
      const r = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        author: (author || "Anonimo").trim(),
        rating: Math.min(5, Math.max(1, Number(rating) || 0)),
        text: (text || "").trim(),
        createdAt: new Date().toISOString(),
      };
      if (!state.reviews[comicId]) state.reviews[comicId] = [];
      state.reviews[comicId].push(r);
    },
    removeReview(state, { comicId, reviewId }) {
      if (!state.reviews[comicId]) return;
      state.reviews[comicId] = state.reviews[comicId].filter(
        (r) => r.id !== reviewId
      );
    },

    normalizeAll(state) {
      state.comics = state.comics.map(normalize);
    },
  },
});
