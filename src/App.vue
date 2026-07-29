<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="container header-inner">
        <router-link class="brand" to="/">
          <img class="brand-logo" src="/a7-logo.jpeg" alt="A7 logo" />
          <span class="brand-text"></span>
        </router-link>
        <button class="nav-toggle" @click="navOpen = !navOpen" :aria-expanded="navOpen.toString()" aria-label="Atvērt navigāciju">
          Menu
        </button>
        <nav :class="['site-nav', { open: navOpen }]">
          <router-link to="/" @click="closeNav">Sākums</router-link>
          <router-link to="/about" @click="closeNav">Par mums</router-link>
          <router-link to="/trainings" @click="closeNav">Treniņi</router-link>
          <router-link to="/camps" @click="closeNav">Nometnes</router-link>
          <router-link to="/shows" @click="closeNav">Šovi</router-link>
        </nav>
      </div>
    </header>

    <main>
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>A7 ielu vingrotāji — Tava ielu vingrošanas komanda.</p>
        <div class="footer-links">
          <a href="mailto:info@a7.lv">info@a7.lv</a>
          <a href="https://forms.gle/your-google-form" target="_blank" rel="noreferrer">Pieteikties tagad</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const navOpen = ref(false);
const closeNav = () => {
  navOpen.value = false;
};
</script>
