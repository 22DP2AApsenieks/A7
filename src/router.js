import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import AboutView from './views/AboutView.vue';
import TrainingsView from './views/TrainingsView.vue';
import CampsView from './views/CampsView.vue';
import ShowsView from './views/ShowsView.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/about', name: 'About', component: AboutView },
  { path: '/trainings', name: 'Trainings', component: TrainingsView },
  { path: '/camps', name: 'Camps', component: CampsView },
  { path: '/shows', name: 'Shows', component: ShowsView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' };
  },
});

export default router;
