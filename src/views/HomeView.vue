<template>
  <div v-if="showAnnouncement" class="announcement-backdrop" @click.self="closeAnnouncement">
    <section class="announcement-modal" role="dialog" aria-modal="true" aria-labelledby="announcement-title">
      <button class="announcement-close" type="button" aria-label="Aizvērt paziņojumu" @click="closeAnnouncement">&times;</button>
      <div class="announcement-content">
        <img class="announcement-school-logo" src="/plavniekkalna-logo.jpg" alt="Pļavniekkalna sākumskolas logo" />
        <span class="announcement-kicker">Aktualitāte</span>
        <h2 id="announcement-title">Ielu vingrošanas pulciņi Pļavniekkalna sākumskolā</h2>
        <p class="announcement-date">Sākot no 15. septembra</p>
        <p>Ar prieku paziņojam, ka vadīsim ielu vingrošanas pulciņus Pļavniekkalna sākumskolā. Galvenais pulciņu mērķis ir veicināt aktīvu dzīvesveidu, uzlabot fiziskās spējas un veidot izpratni par veselīgu dzīvsveidu.</p>
        <a class="btn btn-primary announcement-action" href="https://docs.google.com/forms/d/e/1FAIpQLSd7xaFHjC5orT6gsZMWTufrmrmNUGWkk6Kn5CKNX5Y6NnrvvQ/viewform?usp=dialog" target="_blank" rel="noreferrer" @click="closeAnnouncement">Pieteikties pulciņam</a>
      </div>
    </section>
  </div>

  <section id="top" class="hero home-hero">
    <div class="hero-background"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content">
      <span class="eyebrow">Biedrība</span>
      <h1>A7 ielu vingrotāji</h1>
      <p>Mūsu mērķis – popularizēt ielu vingrošanu un padarīt to pieejamu ikvienam.</p>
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
          <p>Šajā bildē ir redzami A7 sportisti, tomēr treniņiem var pievienoties ikviens. Palīdzam progresēt gan sievietēm, gan bērniem, gan ikvienam citam interesentam.</p>
          <ul class="feature-list">
            <li>Latvijas spēcīgāko ielu vingrotāju vadībā</li>
            <li>Rīgā, Bauskā un Ķekavā</li>
            <li>Veidojam grupu treniņus, balstoties uz sportista vēlamajiem rezultātiem</li>
            <li>Treniņa beigās vienmēr ir neliels kopīgs izaicinājums visai grupai</li>
          </ul>
          <div class="training-actions">
            <a class="btn btn-primary btn-training-form" href="https://docs.google.com/forms/d/e/1FAIpQLScx2y_j9wffW43_AfgOnQKryNw0M9ayDIfnjKGPNjDVMi-4Og/viewform?usp=dialog" target="_blank" rel="noreferrer">Pieteikties treniņiem</a>
            <button class="btn btn-club-form" type="button" @click="showAnnouncement = true">Pieteikties pulciņam</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="shows" class="section services">
    <div class="container">
      <div class="detail-grid">
        <div class="shows-text">
          <span class="eyebrow">Šovi</span>
          <h2>Piedāvājam daudzveidīgu šovu, kas neatstāj vienaldzīgu</h2>
          <p>Esam izveidojuši šova komandu, kurā apvienojušies Latvijas labākie spēka un dinamikas atlēti.</p>
          <ul class="feature-list">
            <li>Festivāliem, korporatīvajiem un publiskajiem pasākumiem</li>
            <li>Pārdomāta katra sīkākā detaļa</li>
            <li>Braucam ar saviem stieņiem, aksesuāriem un mūzikas iekārtām</li>
            <li>Piedāvājam arī paši noorganizēt garākus pasākumus: šovs + kopīga iesildīšanās meistarklase + nelielas, iekļaujošas sacensības skatītājiem</li>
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
        <p>Mūsu galvenais mērķis ir panākt, lai jaunieši no nometnes aiziet zinoši un iegūtās zināšanas var izmantot visas turpmākās dzīves laikā.</p>
        <ul class="feature-list">
          <li>Galvenais mērķis ir veicināt jauniešu izpratni par to, kāpēc ir svarīgi regulāri kustēties un veidot veselīgus ikdienas ieradumus.</li>
          <li>Pavadām laiku kustoties un izaicinot sevi</li>
          <li>Ļoti atraktīvā veidā mācāmies un sportojam kopā</li>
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
          <h2>Mūsuprāt, ielu vingrošana ir LABĀKAIS sporta veids, ar kuru jauniešus iesaistīt sportā, jo:</h2>
          <ul class="feature-list">
            <li>Uzlabo fiziskās spējas, sākot ar spēku un beidzot ar koordināciju un lokanību.</li>
            <li>Ļoti zems traumu risks, it īpaši salīdzinājumā ar sporta zāli un kontakta sporta veidiem.</li>
            <li>Iespēja iemācīties dažādus ielu vingrošanas elementus</li>
            <li>Sporta veids ir viegli pieejams</li>
            <li>Abi valdes locekļi ir vieni no spēcīgākajiem ielu vingrotājiem pasaulē</li>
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
        <h2>Sazinieties ar A7 komandu</h2>
      </div>
      <div class="contact-grid">
        <div class="contact-card">
          <h3>Tālrunis un e-pasts</h3>
          <ul class="contact-list">
            <li>Tālrunis: <a href="tel:+37120305479">+371 20305479</a></li>
            <li>E-pasts: <a href="mailto:a7ieluvingrosana@gmail.com">a7ieluvingrosana@gmail.com</a></li>
            <li>Statūti: <a href="/Statūti.pdf" target="_blank" rel="noreferrer">Lejupielādēt</a></li>
          </ul>
        </div>
        <div class="contact-card">
          <h3>Sociālie tīkli</h3>
          <div class="social-links">
            <a class="social-link" href="https://www.instagram.com/a7ieluvingrotaji?igsh=bGttOHJzOHlxM3R3&utm_source=qr" target="_blank" rel="noreferrer">
              <span>Instagram</span>
              <strong>@a7ieluvingrotaji</strong>
            </a>
            <a class="social-link" href="https://www.facebook.com/share/1BoXpDX1zB/?mibextid=wwXIfr" target="_blank" rel="noreferrer">
              <span>Facebook</span>
              <strong>A7 ielu vingrotāji</strong>
            </a>
            <a class="social-link" href="https://www.tiktok.com/@a7ieluvingrotaji/video/7667657121697221910" target="_blank" rel="noreferrer">
              <span>TikTok</span>
              <strong>@a7ieluvingrotaji</strong>
            </a>
            <a class="social-link" href="https://www.youtube.com/@A7IeluVingrotaji" target="_blank" rel="noreferrer">
              <span>YouTube</span>
              <strong>@a7ieluvingrotaji</strong>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const teamPhotoSrc = ref('/team-photo.png');
const showAnnouncement = ref(false);

function closeAnnouncement() {
  showAnnouncement.value = false;
}

function onEscape(event) {
  if (event.key === 'Escape') closeAnnouncement();
}

onMounted(() => window.addEventListener('keydown', onEscape));
onUnmounted(() => window.removeEventListener('keydown', onEscape));

function onImgError(e) {
  e.target.src = '/hero-bg.jpg';
}
</script>