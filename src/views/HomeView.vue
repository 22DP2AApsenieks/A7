<template>
  <section id="top" class="hero home-hero">
    <div class="hero-background"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content">
      <span class="eyebrow">A7 ielu vingrotāji</span>
      <h1>A7 ielu vingrotāji</h1>
      <p>Mūsu mērķis - popolartizēt un padarīt ielu vingrošanu pieejamu ikvienam.</p>
      <div class="hero-action-links">
        <a class="btn btn-hero btn-primary" href="#trainings">Treniņi</a>
        <a class="btn btn-hero btn-secondary" href="#shows">Šovi</a>
        <a class="btn btn-hero btn-secondary" href="#camps">Nometnes</a>
      </div>
    </div>
  </section>

  <section id="trainings" class="section services">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Treniņi</span>
        <h2>Piedāvājam ielu vingrošanas treniņus</h2>
      </div>
      <div class="detail-grid">
        <div class="detail-media">
          <img :src="teamPhotoSrc" @error="onImgError" alt="A7 team photo" />
        </div>
        <div>
          <p>Šī bilde ir ar A7 sportistiem, tomēr treniņiem var pievienoties ikviens. Arī sievietēm un bērniem, palīdzam progresēt ikvienam </p>
          <ul class="feature-list">
            <li>Latvijas spēcīgāko ielu vingrotāju vadībā</li>
            <li>Rīgā, Bauskā un Ķekavā</li>
            <li>Vedojam grupu treniņus balstoties uz sportista vēlamajiem rezultātiem</li>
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
          <h2>Piedāvājam daudzveidīgu šovu, kas neatstāj vienaldzīgos</h2>
          <p>Esam izveidojuši šova komandu, kurā apvienojušies Latvijas labākie spēka un dinamikas atlēti.</p>
          <ul class="feature-list">
            <li>Festivāliem, korporatīvajiem un publiskajiem pasākumiem</li>
            <li>Pārdomāta katra sīkākā detaļa</li>
            <li>Braucam ar saviem stieņiem, aksesuāriem un mūzikas iekārtām</li>
            <li>Piedāvājam arī paši noorganizēt garākus pasākumus: Šovs + Kopīga iesildīšanās meistarklase + Nelielas, iekļaujošas sacensības skatītājiem</li>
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
        <h2>Vasarās vadām ielu vingrošanas nometnes</h2>
        <p>Mūsu galvenais mērķis ir lai jaunieši aiziet no nometnes zinošu un savas zināšanas var izmantot visai turpmākajai dzīvei</p>
        <ul class="feature-list">
          <li>Galvenais mērķis ir veicināt jauniešu izpratni par to, kāpēc ir svarīgi regulāri kustēties un veidot veselīgus ikdienas ieradumus.</li>
          <li>Pavadām laiku kustotie un izaicinot sevi</li>
          <li>Ļoti atraktīvā veidā mācāies un sportojam kopā</li>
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
            <li>Ļoti zems traumu risks (it īpaši salīdzinot pret sporta zāli un kontakta sporta veidiem).</li>
            <li>Iespēja iemācīties dažādus ielu vingrošanas elementus</li>
            <li>Sportaveids ir viegli pieejams </li>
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
            <li>Tālrunis: <a href="tel:+37120305479">+371 20305479</a></li>
            <li>Gmail: <a href="mailto:a7ieluvingrosana@gmail.com">a7ieluvingrosana@gmail.com</a></li>
            <li>Statūti: <a href="/Statūti.pdf" target="_blank" rel="noreferrer">Lejupielādēt</a></li>
          </ul>
        </div>
        <div class="contact-card">
          <h3>Sociālie tīkli</h3>
          <ul class="contact-list">
            <li>Instagram: <a href="https://www.instagram.com/a7ieluvingrotaji?igsh=bGttOHJzOHlxM3R3&utm_source=qr" target="_blank" rel="noreferrer">@a7ieluvingrotaji</a></li>
            <li>YouTube: <a href="https://www.youtube.com/@A7IeluVingrotaji" target="_blank" rel="noreferrer">Progresā....</a></li>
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
