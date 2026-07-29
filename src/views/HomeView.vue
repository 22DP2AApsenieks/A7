<template>
  <section class="hero home-hero">
    <div class="hero-background"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content">
      
      <h1>A7 Ielu vingrtāji</h1>
      <p>Mēs esam ielu vingrošanas komanda, ar mērķi  poplarizēt un padarīt ielu vingrošanu pieejamu ikvienam.</p>
      <span class="eyebrow">Piedāvājam:</span>
      <div class="hero-action-links">
        <router-link class="btn btn-hero btn-primary" to="/trainings">Treniņus</router-link>
        <router-link class="btn btn-hero btn-secondary" to="/shows">Šovus</router-link>
        <router-link class="btn btn-hero btn-secondary" to="/camps">Nometnes</router-link>
      </div>
    </div>
  </section>

  <section class="section about-a7">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Kāpēc Izveidojām komandu?</span>
        <h2>Mūsuprāt ielu vingrošana ir LABĀKAIS sportaveids ar kuru jauniešus iesaistīt sportā, jo:</h2>
        <ul class="feature-list">
          <li>Attīsta visas ķermeņa fiziskās spējas, sākot ar spēku un beidzot ar koordināciju un lokanību.</li>
          <li>Ļoti zmes traumu risks (it īpaši salīdzinot pret sporta zāli).</li>
          <li>Var iemācīties dažādus ielu vingrošanas elementus elementus</li>
          <li>Viegli pieejams ikvienam </li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section services">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">Mūsu Galvenais mērķis?</span>
        <h2>Pievērst jauniešus ielu vingrošani</h2>
      </div>
      <div class="card-grid">
        <article class="card card-smooth">
          <h3>Treniņi</h3>
          <p>Piedāvājam jauniešiem treniņus. Rīgā, Ķekavā un Bauskā</p>
          <router-link class="link" to="/trainings">  .   Uzzināt vairāk</router-link>
        </article>
        <article class="card card-smooth">
          <h3>Nometnes</h3>
          <p>Vasarās vadām Ielu vingrošanas nometnes.</p>
          <router-link class="link" to="/camps">Uzzināt vairāk</router-link>
        </article>
        <article class="card card-smooth">
          <h3>Šovi</h3>
          <p>Piedāvājam iespaidīgākos ielu vingrošanas šovus, kas paliek atmiņā uz ilgiem laikiem un daudiem rada interesi pameģināt</p>
          <router-link class="link" to="/shows">Uzzināt vairāk</router-link>
        </article>
      </div>
    </div>
  </section>

  <section class="section highlight">
    <div class="container highlight-grid">
      <div>
        <span class="eyebrow">Par mums</span>
        <h2>Mēs esam vairāki augsta līmaņa ielu vingrotāji, kas izmanto savas zināšanas un pieredzi, lai popolarizētu un veicinātu ielu vingrošanu</h2>
        <p></p>
      </div>
      <div class="detail-media">
        <img src="/hero-bg.jpg" alt="A7 ielu vingrošanas komanda" />
      </div>
    </div>
  </section>


</template>
