<template>
  <section class="hero home-hero">
    <div class="hero-background"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content">
      <span class="eyebrow">A7 ielu vingrotāji</span>
      <h1>Treniņi. Nometnes. Šovi.</h1>
      <p>Mēs radām spēcīgu ielu vingrošanas sajūtu — ātri, stilīgi un profesionāli. Jūsu nākamais solis ir kustība, komanda un skatītāju enerģija.</p>
      <div class="hero-pill-row">
        <span>Treniņi</span>
        <span>Nometnes</span>
        <span>Šovi</span>
      </div>
      <div class="hero-actions">
        <router-link class="btn btn-primary" to="/trainings">Pieteikties treniņiem</router-link>
        <router-link class="btn btn-secondary" to="/about">Uzzināt vairāk</router-link>
      </div>
    </div>
  </section>

  <section class="section services">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Mūsu piedāvājums</span>
        <h2>Treniņi, nometnes un šovi — viss vienā A7 paketē</h2>
      </div>
      <div class="card-grid">
        <article class="card card-smooth">
          <h3>Treniņi</h3>
          <p>Intensīvi ielu vingrošanas treniņi, kas attīsta spēku, elastību un kustību pārliecību.</p>
          <router-link class="link" to="/trainings">Uzzināt vairāk</router-link>
        </article>
        <article class="card card-smooth">
          <h3>Nometnes</h3>
          <p>Vasaras un brīvdienu nometnes ar pilnu programmu, komandas spēku un ielu stila pieredzi.</p>
          <router-link class="link" to="/camps">Uzzināt vairāk</router-link>
        </article>
        <article class="card card-smooth">
          <h3>Šovi</h3>
          <p>Emocionāli un vizuāli spēcīgi ielu vingrošanas šovi, kas pārveido jebkuru pasākumu.</p>
          <router-link class="link" to="/shows">Uzzināt vairāk</router-link>
        </article>
      </div>
    </div>
  </section>

  <section class="section highlight">
    <div class="container highlight-grid">
      <div>
        <span class="eyebrow">A7 ir dizains un dinamika</span>
        <h2>Stilīgs un plaši pielāgojams risinājums</h2>
        <p>Mājaslapa ir gatava jūsu saturam. Nākamais solis ir izmainīt tekstus un bildes — pārējais jau ir uztaisīts ar skaidru, tumšu un elegantu ielu vibe.</p>
      </div>
      <div class="detail-media">
        <img src="https://images.unsplash.com/photo-1519222970733-f546218fa6d7?auto=format&fit=crop&w=900&q=80" alt="Athlete in motion" />
      </div>
    </div>
  </section>

  <section class="section gallery">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Skaista atmosfēra</span>
        <h2>Parādām A7 kustības stilu</h2>
      </div>
      <div class="image-grid">
        <img src="https://picsum.photos/id/1011/600/450" alt="Sample gallery 1" />
        <img src="https://picsum.photos/id/1025/600/450" alt="Sample gallery 2" />
        <img src="https://picsum.photos/id/1035/600/450" alt="Sample gallery 3" />
      </div>
    </div>
  </section>
</template>
