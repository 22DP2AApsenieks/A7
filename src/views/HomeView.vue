<template>
  <section id="top" class="hero home-hero">
    <div class="hero-background"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content">
      <span class="eyebrow">A7 ielu vingrotāji</span>
      <h1>A7 ielu vingrotāji</h1>
      <p>Mēs esam ielu vingrošanas komanda, kas popularizē kustību, spēku un komandas garu — pieejami ikvienam, kurš vēlas izmēģināt kaut ko īpašu.</p>
      <div class="hero-action-links">
        <a class="btn btn-hero btn-primary" href="#trainings">Skatīt treniņus</a>
        <a class="btn btn-hero btn-secondary" href="#shows">Skatīt šovus</a>
        <a class="btn btn-hero btn-secondary" href="#camps">Skatīt nometnes</a>
      </div>
    </div>
  </section>

  <section id="trainings" class="section services">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Treniņi</span>
        <h2>Piedāvājam ielu vingrošanas treniņus ikvienam</h2>
      </div>
      <div class="detail-grid">
        <div class="detail-media">
          <img :src="teamPhotoSrc" @error="onImgError" alt="A7 team photo" />
        </div>
        <div>
          <p>Pa kreisi ir redzama bilde ar A7 sportistiem, tomēr treniņiem var pievienoties ikviens. Arī sievietēm un bērniem, palīdzam progresēt ikvienam </p>
          <ul class="feature-list">
            <li>Latvijas spēcīgāko ielu vingrotāju vadībā</li>
            <li>Rīgā, Bauskā un Ķekavā</li>
            <li>Vedojam treniņus balstoties uz klienta vēlamajiem rezultātiem</li>
            <li>Treniņa beigās vienmēr neliels kopīgs izaicinājums visai grupai</li>
          </ul>
          <a class="btn btn-primary btn-training-form" href="https://docs.google.com/forms/d/e/1FAIpQLScx2y_j9wffW43_AfgOnQKryNw0M9ayDIfnjKGPNjDVMi-4Og/viewform?usp=dialog" target="_blank" rel="noreferrer">Pieteikties treniņiem</a>
        </div>
      </div>
    </div>
  </section>

  <section id="shows" class="section services">
    <div class="container">
      <div class="detail-grid">
        <div class="shows-text">
          <span class="eyebrow">Šovi</span>
          <h2>Iespaidīgi uzstāšanās, kas atstāj iespaidu</h2>
          <p>Mēs veidojam šovus festivāliem, publiskiem pasākumiem un korporatīvajiem notikumiem — ar skatuves dinamiku, stilīgu estētiku un publikas iesaisti.</p>
          <ul class="feature-list">
            <li>Festivāliem, korporatīvajiem un publiskajiem pasākumiem</li>
            <li>Publikas iesaiste un vizuāli efektīvi elementi</li>
            <li>Stils, drošība un skatuves dinamika</li>
          </ul>
        </div>
        <div class="detail-media">
          <video class="shows-video" src="/shows-video.mp4" playsinline autoplay muted loop preload="metadata" poster="/hero-bg.jpg" aria-label="A7 show video"></video>
        </div>
      </div>
    </div>
  </section>

  <section id="camps" class="section highlight">
    <div class="container detail-grid">
      <div class="detail-media">
        <img src="/nometne-photo.png" alt="Camp session" />
      </div>
      <div>
        <span class="eyebrow">Nometnes</span>
        <h2>Intensīvas nometnes, kas paceļ līmeni</h2>
        <p>A7 nometnes ir pilna dienas programma ar vingrošanu, komandas aktivitātēm, šovu sagatavošanu un lielisku atmosfēru.</p>
        <ul class="feature-list">
          <li>Katru dienu programmas ar augstu intensitāti</li>
          <li>Vingrošana, šovu sagatavošana un komandas aktivitātes</li>
          <li>Atbalstoša un motivējoša vide</li>
        </ul>
      </div>
    </div>
  </section>

  <section id="about" class="section about-a7">
    <div class="container">
      <div class="about-grid">
        <div class="about-text">
          <span class="eyebrow">Par mums</span>
          <h2>Mūsuprāt ielu vingrošana ir LABĀKAIS sportaveids ar kuru jauniešus iesaistīt sportā, jo:</h2>
          <ul class="feature-list">
            <li>Uzlabo fiziskās spējas, sākot ar spēku un beidzot ar koordināciju un lokanību.</li>
            <li>Ļoti zems traumu risks (it īpaši salīdzinot pret sporta zāli).</li>
            <li>Var iemācīties dažādus ielu vingrošanas elementus elementus</li>
            <li>Viegli pieejams ikvienam </li>
            <li>Valdes locekļi abi ir vieni no stiprakajiem ielu vingrotājiem pasaulē </li>
          </ul>
        </div>
        <div class="detail-media">
          <img src="/hero-bg.jpg" alt="A7 ielu vingrošanas komanda" />
        </div>
      </div>
    </div>
  </section>

  <section id="contacts" class="section contacts">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Kontakti</span>
        <h2>Sazinieties ar A7 komandai</h2>
      </div>
      <div class="contact-grid">
        <div class="contact-card">
          <h3>Tālrunis un e-pasts</h3>
          <ul class="contact-list">
            <li>Tālrunis: <a href="tel:+37112345678">+371 1234 5678</a></li>
            <li>Gmail: <a href="mailto:a7ieluvingrotaji@gmail.com">a7ieluvingrotaji@gmail.com</a></li>
            <li>Statūti: Pieejami pēc pieprasījuma</li>
          </ul>
        </div>
        <div class="contact-card">
          <h3>Sociālie tīkli</h3>
          <ul class="contact-list">
            <li>Instagram: <a href="https://www.instagram.com/a7_ielu_vingrotaji" target="_blank" rel="noreferrer">@a7_ielu_vingrotaji</a></li>
            <li>YouTube: <a href="https://www.youtube.com/@A7IeluVingrotaji" target="_blank" rel="noreferrer">A7 ielu vingrotāji</a></li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  </template>

  <script setup>
  import { ref } from 'vue';

  const teamPhotoSrc = ref('/team-photo.png');
  function onImgError(e) {
    e.target.src = '/hero-bg.jpg';
  }
  </script>
