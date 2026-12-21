<template>
  <div v-if="showCompetitionPopup" class="private-training-backdrop" @click.self="closeCompetitionPopup">
    <section class="private-training-modal competition-modal" role="dialog" aria-modal="true" aria-labelledby="competition-title">
      <button class="private-training-close" type="button" aria-label="Aizvērt sacensību informāciju" @click="closeCompetitionPopup">&times;</button>
      <div class="private-training-content competition-content">
        <h2 id="competition-title">Nākamās sacensības</h2>
        <img class="competition-poster" src="/DynamixOnly16JanPOSTER.jpg" alt="Dynamix Only sacensību plakāts" />
        <div class="competition-actions">
          <a class="btn btn-primary" href="https://forms.gle/pGWgzpmuNz22ZtLr9" target="_blank" rel="noopener noreferrer">Reģistrēties</a>
          <a class="btn btn-secondary" href="https://docs.google.com/document/d/1DIigXNPcg_yVpTGrmVWa9qWMOm4I1yveFMVKCtJ5gqg/edit?usp=drivesdk" target="_blank" rel="noopener noreferrer">Nolikums</a>
        </div>
      </div>
    </section>
  </div>

  <div v-if="showPrivateTraining" class="private-training-backdrop" @click.self="closePrivateTraining">
    <section class="private-training-modal" role="dialog" aria-modal="true" aria-labelledby="private-training-title">
      <button class="private-training-close" type="button" aria-label="Aizvērt privāto treniņu informāciju" @click="closePrivateTraining">&times;</button>
      <div class="private-training-content">
        <span class="private-training-kicker">Privātie treniņi</span>
        <h2 id="private-training-title">A7 ielu vingrošanas treneri:</h2>
        <div class="trainer-grid">
          <article v-for="(trainer, index) in trainers" :key="index" class="trainer-card">
            <img v-if="trainer.image" class="trainer-image" :src="trainer.image" :alt="trainer.name" />
            <div v-else class="trainer-image trainer-image-placeholder">Trenera foto</div>
            <div class="trainer-info">
              <h3>{{ trainer.name }}</h3>
              <p>{{ trainer.description }}</p>
              <dl class="trainer-details">
                <div class="trainer-detail">
                  <dt>Sasniegumi un pieredze</dt>
                  <dd>{{ trainer.experience || 'Pievienojiet trenera sasniegumus un pieredzi' }}</dd>
                </div>
                <div class="trainer-detail">
                  <dt>Kontaktinformācija</dt>
                  <dd>{{ trainer.contact || 'Pievienojiet tālruni vai sociālo tīklu informāciju' }}</dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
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
          <p>Šajā bildē ir redzami A7 sportisti, tomēr treniņiem var pievienoties ikviens. Piedāvājam grupu treniņus, ielu vingrošanu un privātos treniņus dažāda vecuma un sagatavotības cilvēkiem.</p>
          <ul class="feature-list">
            <li>Latvijas spēcīgāko ielu vingrotāju vadībā</li>
            <li>ielu vingrošana Ķekavā, Rīgā un Jūrmalā</li>
            <li>Aicināts ikviens: Ielu vingrošana var tikt peilāgota katram</li>
          </ul>
          <div class="training-actions">
            <a class="btn btn-primary btn-training-form" href="https://docs.google.com/forms/d/e/1FAIpQLSf5_0XEpqZk_oxAAHZgx3bB6EptZ7vzwx16dlH_pS4sc0gXmA/viewform" target="_blank" rel="noreferrer">Grupu treniņi Rīgā</a>
            <a class="btn btn-training-form" href="https://docs.google.com/forms/d/e/1FAIpQLSc-n0x3ECWBvj3D0kGKxILSQDbfsJzv35XZS1coRue3eMDuKg/viewform?usp=header" target="_blank" rel="noreferrer">Ielu vingrošana Jūrmalā</a>
            <button class="btn btn-club-form" type="button" @click="showPrivateTraining = true">Privātie treniņi</button>
            <a class="btn btn-club-form" href="https://docs.google.com/forms/d/e/1FAIpQLSd7xaFHjC5orT6gsZMWTufrmrmNUGWkk6Kn5CKNX5Y6NnrvvQ/viewform?usp=dialog" target="_blank" rel="noreferrer">Pulciņi</a>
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
          <a class="btn btn-primary show-offer-button" href="/Ielu%20vingro%C5%A1anas%20%C5%A1ovu%20pied%C4%81v%C4%81jums%20un%20t%C4%81me.pdf" target="_blank" rel="noreferrer">Lejupielādēt tāmi</a>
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
        <iframe
          class="camp-video"
          src="https://www.youtube-nocookie.com/embed/o-607LZ7Jd4"
          title="Ielu vingrošanas nometnes video"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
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
const showPrivateTraining = ref(false);
const showCompetitionPopup = ref(true);
const trainers = [
  {
    name: 'Ādams Apšenieks',
    image: '/adam.jpeg',
    experience: '20 gadu vecumā ieguva 7 vietu pasaules čempionātā ielu vingrošanā, viens no latvijas spēcīgākajiem ielu vingrotājiem. Biedrības valdes loceklis un dibinātājs.',
    contact: '29770610',
  },
  {
    name: 'Edgars Mediņš',
    image: '/edgars.jpeg',
    experience: 'Sertificēts fitnesa un ielu vingrošanas treneris. Sacensību sportists. Biedrības valdes loceklis un dibinātājs.',
    contact: '20305479',
  },
  {
    name: 'Elīss Jānis Depše',
    image: '',
    description: 'Freestyle treneris',
    experience: '...',
    contact: '26365668',
  },
];

function closePrivateTraining() {
  showPrivateTraining.value = false;
}

function closeCompetitionPopup() {
  showCompetitionPopup.value = false;
}

function onEscape(event) {
  if (event.key === 'Escape') {
    closePrivateTraining();
    closeCompetitionPopup();
  }
}

onMounted(() => window.addEventListener('keydown', onEscape));
onUnmounted(() => window.removeEventListener('keydown', onEscape));

function onImgError(e) {
  e.target.src = '/hero-bg.jpg';
}
</script>