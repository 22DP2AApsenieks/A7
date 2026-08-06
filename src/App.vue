<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#top" @click="closeNav">
          <img class="brand-logo" src="/a7-logo.jpeg" alt="A7 logo" />
          <span class="brand-text"></span>
        </a>
        <button class="nav-toggle" @click="navOpen = !navOpen" :aria-expanded="navOpen.toString()" aria-label="Atvērt navigāciju">
          Navigācijas josla
        </button>
        <nav :class="['site-nav', { open: navOpen }]">
          <a href="#top" @click="closeNav">Sākums</a>
          <a href="#trainings" @click="closeNav">Treniņi</a>
          <a href="#shows" @click="closeNav">Šovi</a>
          <a href="#camps" @click="closeNav">Nometnes</a>
          <a href="#about" @click="closeNav">Par mums</a>
          <a href="#contacts" @click="closeNav">Kontakti</a>
        </nav>
      </div>
    </header>

    <main>
      <HomeView />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>A7 ielu vingrotāji — Tava ielu vingrošanas komanda.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import HomeView from './views/HomeView.vue';

const navOpen = ref(false);
const closeNav = () => {
  navOpen.value = false;
};
</script>
